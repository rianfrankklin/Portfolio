import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { initializeApp, getApps } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const configPath = path.join(__dirname, 'firebase-applet-config.json');
let firebaseConfig = null;
let db = null;

if (fs.existsSync(configPath)) {
  try {
    firebaseConfig = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    if (firebaseConfig.projectId && firebaseConfig.firestoreDatabaseId) {
      const adminApp =
        getApps().length > 0
          ? getApps()[0]
          : initializeApp({ projectId: firebaseConfig.projectId });
      db = getFirestore(adminApp, firebaseConfig.firestoreDatabaseId);
    }
  } catch (err) {
    console.error('Failed to initialize Firebase Admin:', err.message);
  }
}

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.use(express.json({ limit: '32kb' }));

const ALLOWED_TOPICS = new Set([
  'Collaboration',
  'Internship / Role',
  'Project Feedback',
  'General Note',
]);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const rateBuckets = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const bucket = rateBuckets.get(ip) || [];
  const recent = bucket.filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    rateBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(ip, recent);
  if (rateBuckets.size > 500) {
    for (const [key, list] of rateBuckets.entries()) {
      if (list.every((ts) => now - ts >= RATE_WINDOW_MS)) {
        rateBuckets.delete(key);
      }
    }
  }
  return false;
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, databaseReady: Boolean(db) });
});

app.post('/api/inquiries', async (req, res) => {
  const clientIp = req.ip || 'unknown';
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      error: 'Too many notes sent recently. Please try again in a few minutes.',
    });
  }

  const body = req.body || {};
  // Silent honeypot check for automated spam bots
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return res.status(201).json({
      ok: true,
      refCode: crypto.randomBytes(3).toString('hex').toUpperCase(),
      createdAt: new Date().toISOString(),
    });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const topic = typeof body.topic === 'string' ? body.topic.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (name.length < 2 || name.length > 100) {
    return res.status(400).json({ error: 'Please enter your name (2–100 characters).' });
  }
  if (!EMAIL_RE.test(email) || email.length > 160) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (!ALLOWED_TOPICS.has(topic)) {
    return res.status(400).json({ error: 'Please choose a valid topic.' });
  }
  if (message.length < 10 || message.length > 2500) {
    return res.status(400).json({ error: 'Please write a short note (10–2500 characters).' });
  }

  if (!db) {
    return res.status(503).json({
      error: 'Correspondence service is temporarily unavailable. Please email rianfrankklin@gmail.com directly.',
    });
  }

  const refCode = crypto.randomBytes(3).toString('hex').toUpperCase();
  const createdAt = new Date().toISOString();

  try {
    await db.collection('inquiries').add({
      refCode,
      name,
      email,
      topic,
      message,
      status: 'unread',
      createdAt,
    });
    return res.status(201).json({ ok: true, refCode, createdAt });
  } catch (err) {
    console.error('Inquiry write failed:', err.message);
    return res.status(500).json({
      error: 'Could not dispatch your note right now. Please email rianfrankklin@gmail.com directly.',
    });
  }
});

const distDir = path.join(__dirname, 'dist');
app.use(
  express.static(distDir, {
    maxAge: '1h',
    setHeaders: (res, filePath) => {
      if (filePath.endsWith('.html')) {
        res.setHeader('Cache-Control', 'no-cache');
      }
    },
  })
);

app.get('*', (_req, res) => {
  const indexHtml = path.join(distDir, 'index.html');
  if (fs.existsSync(indexHtml)) {
    res.setHeader('Cache-Control', 'no-cache');
    return res.sendFile(indexHtml);
  }
  return res.status(503).send('Application build missing.');
});

const port = Number(process.env.PORT || 8080);
const host = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

app.listen(port, host, () => {
  console.log(`Portfolio server listening on http://localhost:${port}`);
});
