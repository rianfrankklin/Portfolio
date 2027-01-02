import React, { useMemo, useState } from 'react';
import { Activity, Compass, Gamepad2, RotateCcw, ShieldCheck } from 'lucide-react';

const LAB_DEMOS = [
  {
    id: 'studyforge',
    num: '01',
    title: 'StudyForge Goal Engine',
    sub: 'Conic ring math & goal threshold preview',
    icon: Activity,
  },
  {
    id: 'judgeit',
    num: '02',
    title: 'JudgeIt RBAC Simulator',
    sub: 'Role-based route guard matrix (PR #1 context)',
    icon: ShieldCheck,
  },
  {
    id: 'fish',
    num: '03',
    title: 'Fish Collector FSM',
    sub: 'Live state machine from CS50x Scratch game',
    icon: Gamepad2,
  },
  {
    id: 'elsewhere',
    num: '04',
    title: 'Elsewhere Budget Calc',
    sub: 'Multi-currency trip cost breakdown preview',
    icon: Compass,
  },
];

const ELSEWHERE_RATES = {
  INR: { symbol: '₹', locale: 'en-IN', stay: 3800, food: 1200, transit: 500, exp: 800 },
  USD: { symbol: '$', locale: 'en-US', stay: 120, food: 45, transit: 18, exp: 30 },
  EUR: { symbol: '€', locale: 'de-DE', stay: 110, food: 40, transit: 15, exp: 25 },
};

const ROLES = ['Visitor', 'Student', 'Teacher', 'Administrator'];
const ROUTES = [
  { path: '/problems', label: 'Browse Problems', allowed: ['Visitor', 'Student', 'Teacher', 'Administrator'] },
  { path: '/tasks', label: 'Assigned Tasks', allowed: ['Student'] },
  { path: '/submissions', label: 'Submission History', allowed: ['Student', 'Teacher'] },
  { path: '/admin/teachers', label: 'Teacher Management', allowed: ['Administrator'] },
];

export function EngineeringLab() {
  const [active, setActive] = useState('studyforge');

  // Demo 1: StudyForge
  const [hoursToday, setHoursToday] = useState(2.5);
  const [dailyGoal, setDailyGoal] = useState(4);
  const goalPct = Math.min(100, Math.round((hoursToday / Math.max(dailyGoal, 1)) * 100));

  // Demo 2: JudgeIt RBAC
  const [selectedRole, setSelectedRole] = useState('Student');
  const [selectedRoute, setSelectedRoute] = useState(ROUTES[1].path);

  const rbacResult = useMemo(() => {
    const routeObj = ROUTES.find((r) => r.path === selectedRoute) || ROUTES[0];
    const ok = routeObj.allowed.includes(selectedRole);
    return { ok, routeObj };
  }, [selectedRole, selectedRoute]);

  // Demo 3: Fish Collector FSM
  const [gameState, setGameState] = useState('START');
  const [score, setScore] = useState(0);
  const [gameLog, setGameLog] = useState(['[INIT] Stage loaded. Press START to play.']);

  // Demo 4: Elsewhere Budget Calculator
  const [currency, setCurrency] = useState('INR');
  const [travelers, setTravelers] = useState(2);
  const [nights, setNights] = useState(3);

  const tripBudget = useMemo(() => {
    const r = ELSEWHERE_RATES[currency];
    const days = nights + 1;
    const stay = r.stay * nights;
    const food = r.food * days * travelers;
    const transit = r.transit * days * travelers;
    const exp = r.exp * days * travelers;
    const total = stay + food + transit + exp;
    const fmt = (n) => `${r.symbol}${Math.round(n).toLocaleString(r.locale)}`;
    return { stay, food, transit, exp, total, perPerson: total / travelers, perDay: total / days, fmt };
  }, [currency, travelers, nights]);

  function pushLog(entry) {
    setGameLog((prev) => [entry, ...prev].slice(0, 5));
  }

  function handleGameEvent(evt) {
    if (evt === 'RESTART') {
      setGameState('START');
      setScore(0);
      pushLog('[KEY: R] Player, fish, crab, and score reset → START');
      return;
    }
    if (evt === 'START') {
      if (gameState !== 'START') return;
      setGameState('PLAYING');
      pushLog('[EVENT] Game started → PLAYING (arrows move cat, crab chases)');
      return;
    }
    if (gameState !== 'PLAYING') {
      pushLog(`[IGNORED] Frozen in ${gameState}. Press R to restart.`);
      return;
    }
    if (evt === 'FISH') {
      const next = score + 1;
      setScore(next);
      if (next >= 10) {
        setGameState('VICTORY');
        pushLog('[SCORE 10/10] Target reached → VICTORY (sprites frozen)');
      } else {
        pushLog(`[COLLISION] Caught fish → score = ${next}/10`);
      }
    } else if (evt === 'CRAB') {
      setGameState('GAME OVER');
      pushLog('[COLLISION] Caught by crab → GAME OVER (sprites frozen)');
    }
  }

  return (
    <section className="section section-band" id="lab">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <div className="mono section-index">02 / Engineering Lab</div>
            <h2 className="section-title">
              Interactive <span className="serif-italic">Playgrounds.</span>
            </h2>
            <p className="section-sub">
              Browser-computed mini demos distilled straight from my real projects — tweak inputs,
              test role guards, and step through live state transitions.
            </p>
          </div>
        </div>

        <div className="lab-grid reveal">
          <div className="lab-sidebar" role="tablist" aria-label="Choose interactive demo">
            {LAB_DEMOS.map((d) => {
              const Icon = d.icon;
              return (
                <button
                  key={d.id}
                  type="button"
                  role="tab"
                  aria-selected={active === d.id}
                  className={`lab-tab ${active === d.id ? 'active' : ''}`}
                  onClick={() => setActive(d.id)}
                >
                  <span className="mono lab-tab-num">{d.num}</span>
                  <div style={{ minWidth: 0 }}>
                    <div className="lab-tab-title">
                      <Icon size={14} aria-hidden="true" /> {d.title}
                    </div>
                    <div className="lab-tab-sub">{d.sub}</div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lab-stage">
            {active === 'studyforge' && (
              <div className="lab-demo">
                <div className="lab-demo-head mono">
                  <span>STUDYFORGE · LIVE GOAL CALCULATOR</span>
                  <span style={{ color: 'var(--pine)' }}>
                    {hoursToday >= dailyGoal ? 'GOAL REACHED ✓' : 'IN PROGRESS'}
                  </span>
                </div>

                <div className="lab-sf-body">
                  <div
                    className="lab-ring"
                    style={{
                      background: `conic-gradient(var(--pine) ${goalPct}%, var(--rule) ${goalPct}%)`,
                    }}
                  >
                    <div className="lab-ring-core">
                      <strong>{goalPct}%</strong>
                      <span className="mono">
                        {hoursToday}h / {dailyGoal}h
                      </span>
                    </div>
                  </div>

                  <div className="lab-controls">
                    <div className="field">
                      <label className="mono" htmlFor="lab-hours">
                        Hours Studied Today: {hoursToday}h
                      </label>
                      <input
                        id="lab-hours"
                        type="range"
                        min="0"
                        max="16"
                        step="0.25"
                        value={hoursToday}
                        onChange={(e) => setHoursToday(Number(e.target.value))}
                      />
                    </div>
                    <div className="field" style={{ marginBottom: 0 }}>
                      <label className="mono" htmlFor="lab-goal">
                        Daily Target Goal: {dailyGoal}h
                      </label>
                      <input
                        id="lab-goal"
                        type="range"
                        min="1"
                        max="16"
                        step="1"
                        value={dailyGoal}
                        onChange={(e) => setDailyGoal(Number(e.target.value))}
                      />
                    </div>
                    <p className="lab-caption">
                      {hoursToday >= dailyGoal
                        ? 'Amazing! You reached your daily goal.'
                        : `${(dailyGoal - hoursToday).toFixed(2)}h remaining — every focused minute matters.`}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {active === 'judgeit' && (
              <div className="lab-demo">
                <div className="lab-demo-head mono">
                  <span>JUDGEIT · ROLE GUARD SIMULATOR</span>
                  <span style={{ color: rbacResult.ok ? 'var(--pine)' : 'var(--accent)' }}>
                    {rbacResult.ok ? '200 ALLOWED' : '403 DENIED'}
                  </span>
                </div>

                <div className="lab-chip-group">
                  <span className="mono" style={{ color: 'var(--ink-muted)' }}>Active Role</span>
                  <div className="tag-row">
                    {ROLES.map((r) => (
                      <button
                        key={r}
                        type="button"
                        className={`lab-pill ${selectedRole === r ? 'active' : ''}`}
                        onClick={() => setSelectedRole(r)}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="lab-chip-group">
                  <span className="mono" style={{ color: 'var(--ink-muted)' }}>Target Route</span>
                  <div className="tag-row">
                    {ROUTES.map((rt) => (
                      <button
                        key={rt.path}
                        type="button"
                        className={`lab-pill ${selectedRoute === rt.path ? 'active' : ''}`}
                        onClick={() => setSelectedRoute(rt.path)}
                      >
                        {rt.path}
                      </button>
                    ))}
                  </div>
                </div>

                <div className={`lab-terminal mono ${rbacResult.ok ? 'ok' : 'deny'}`}>
                  <div>$ REQUEST GET {selectedRoute} (role={selectedRole})</div>
                  <div>→ Route: {rbacResult.routeObj.label}</div>
                  <div>→ Allowed Roles: [{rbacResult.routeObj.allowed.join(', ')}]</div>
                  <div style={{ marginTop: 6, color: rbacResult.ok ? 'var(--pine)' : 'var(--accent)' }}>
                    ⇒ {rbacResult.ok ? 'ACCESS GRANTED · Proceed to controller' : 'ACCESS BLOCKED · Redirect to login'}
                  </div>
                </div>
              </div>
            )}

            {active === 'fish' && (
              <div className="lab-demo">
                <div className="lab-demo-head mono">
                  <span>FISH COLLECTOR · STATE MACHINE</span>
                  <span
                    style={{
                      color:
                        gameState === 'VICTORY'
                          ? 'var(--pine)'
                          : gameState === 'GAME OVER'
                            ? 'var(--accent)'
                            : 'var(--amber)',
                    }}
                  >
                    STATE: {gameState} · {score}/10
                  </span>
                </div>

                <div className="lab-fsm-actions">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => handleGameEvent('START')}
                    disabled={gameState !== 'START'}
                  >
                    Start Game
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => handleGameEvent('FISH')}
                  >
                    Catch Fish (+1)
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => handleGameEvent('CRAB')}
                  >
                    Hit Crab
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => handleGameEvent('RESTART')}
                  >
                    <RotateCcw size={13} /> Press R
                  </button>
                </div>

                <div className="lab-terminal mono">
                  {gameLog.map((line, i) => (
                    <div key={`${i}-${line}`} style={{ opacity: i === 0 ? 1 : 0.65 }}>
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {active === 'elsewhere' && (
              <div className="lab-demo">
                <div className="lab-demo-head mono">
                  <span>ELSEWHERE · BUDGET ESTIMATOR</span>
                  <span style={{ color: 'var(--pine)' }}>
                    {travelers} {travelers === 1 ? 'TRAVELER' : 'TRAVELERS'} · {nights}N/{nights + 1}D
                  </span>
                </div>

                <div className="lab-chip-group">
                  <span className="mono" style={{ color: 'var(--ink-muted)' }}>Currency</span>
                  <div className="tag-row">
                    {Object.keys(ELSEWHERE_RATES).map((code) => (
                      <button
                        key={code}
                        type="button"
                        className={`lab-pill ${currency === code ? 'active' : ''}`}
                        onClick={() => setCurrency(code)}
                      >
                        {code} {ELSEWHERE_RATES[code].symbol}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="lab-controls">
                  <div className="field">
                    <label className="mono" htmlFor="lab-travelers">
                      Travelers: {travelers}
                    </label>
                    <input
                      id="lab-travelers"
                      type="range"
                      min="1"
                      max="8"
                      step="1"
                      value={travelers}
                      onChange={(e) => setTravelers(Number(e.target.value))}
                    />
                  </div>
                  <div className="field" style={{ marginBottom: 0 }}>
                    <label className="mono" htmlFor="lab-nights">
                      Nights: {nights}
                    </label>
                    <input
                      id="lab-nights"
                      type="range"
                      min="1"
                      max="14"
                      step="1"
                      value={nights}
                      onChange={(e) => setNights(Number(e.target.value))}
                    />
                  </div>
                </div>

                <div className="lab-elsewhere-bar" aria-hidden="true">
                  <span style={{ width: `${(tripBudget.stay / tripBudget.total) * 100}%`, background: 'var(--pine)' }} />
                  <span style={{ width: `${(tripBudget.food / tripBudget.total) * 100}%`, background: 'var(--accent)' }} />
                  <span style={{ width: `${(tripBudget.transit / tripBudget.total) * 100}%`, background: 'var(--amber)' }} />
                  <span style={{ width: `${(tripBudget.exp / tripBudget.total) * 100}%`, background: 'var(--ink-muted)' }} />
                </div>

                <div className="lab-terminal mono ok">
                  <div>→ Stay ({nights} nights): {tripBudget.fmt(tripBudget.stay)} · Food: {tripBudget.fmt(tripBudget.food)}</div>
                  <div>→ Transit: {tripBudget.fmt(tripBudget.transit)} · Experiences: {tripBudget.fmt(tripBudget.exp)}</div>
                  <div style={{ marginTop: 6, color: 'var(--pine)' }}>
                    ⇒ TOTAL {tripBudget.fmt(tripBudget.total)} · {tripBudget.fmt(tripBudget.perPerson)}/person · {tripBudget.fmt(tripBudget.perDay)}/day
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
