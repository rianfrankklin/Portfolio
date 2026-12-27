import React from 'react';

export function SealStamp({ size = 34, rotation = 0 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      style={{
        transform: `rotate(${rotation}deg)`,
        transition: 'transform 0.15s linear',
      }}
    >
      <circle cx="32" cy="32" r="29" stroke="currentColor" strokeWidth="1.5" opacity="0.28" />
      <circle
        cx="32"
        cy="32"
        r="24"
        stroke="var(--accent)"
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />
      <text
        x="32"
        y="39"
        textAnchor="middle"
        fill="currentColor"
        style={{
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontStyle: 'italic',
          fontSize: '24px',
        }}
      >
        RF
      </text>
    </svg>
  );
}

export function CropMarks() {
  return (
    <>
      <span className="crop-mark crop-tl" aria-hidden="true" />
      <span className="crop-mark crop-tr" aria-hidden="true" />
      <span className="crop-mark crop-bl" aria-hidden="true" />
      <span className="crop-mark crop-br" aria-hidden="true" />
    </>
  );
}
