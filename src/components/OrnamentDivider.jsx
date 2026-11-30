import React from 'react';

export function LotusDivider({ light = false }) {
  const stroke = light ? '#f5d882' : '#c8942e';
  const accent = light ? '#ffd9cc' : '#8d1428';
  return (
    <div className="lotus-divider" aria-hidden="true">
      <svg viewBox="0 0 240 28" fill="none">
        <line x1="8" y1="14" x2="92" y2="14" stroke={stroke} strokeWidth="1" strokeOpacity="0.65" />
        <line x1="148" y1="14" x2="232" y2="14" stroke={stroke} strokeWidth="1" strokeOpacity="0.65" />
        <circle cx="96" cy="14" r="2" fill={stroke} />
        <circle cx="144" cy="14" r="2" fill={stroke} />
        <path
          d="M120 4C123.5 9.5 123.5 16 120 22C116.5 16 116.5 9.5 120 4Z"
          stroke={stroke}
          strokeWidth="1.3"
          fill={accent}
          fillOpacity="0.25"
        />
        <path
          d="M120 22C114 19 109 14 109 9C114 10 118 14 120 22Z"
          stroke={stroke}
          strokeWidth="1.2"
        />
        <path
          d="M120 22C126 19 131 14 131 9C126 10 122 14 120 22Z"
          stroke={stroke}
          strokeWidth="1.2"
        />
        <circle cx="120" cy="24.5" r="1.5" fill={stroke} />
      </svg>
    </div>
  );
}

export function MandalaCorner({ position = 'tl' }) {
  return (
    <svg
      className={`mandala-corner ${position}`}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <path d="M4 60V18C4 10.268 10.268 4 18 4H60" stroke="#c8942e" strokeWidth="1.3" />
      <path d="M11 52V20C11 15.029 15.029 11 20 11H52" stroke="#8d1428" strokeWidth="0.9" strokeOpacity="0.55" />
      <circle cx="16" cy="16" r="3" stroke="#c8942e" strokeWidth="1.1" />
      <path d="M22 4C22 10 18 14 12 14" stroke="#c8942e" strokeWidth="1" strokeOpacity="0.7" />
      <path d="M4 22C10 22 14 18 14 12" stroke="#c8942e" strokeWidth="1" strokeOpacity="0.7" />
    </svg>
  );
}
