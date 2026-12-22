import React from 'react';

export function LogoMark({ size = 40 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="logo-mark-svg"
    >
      <rect width="64" height="64" rx="14" fill="#191411" />
      <rect
        x="3.5"
        y="3.5"
        width="57"
        height="57"
        rx="11"
        stroke="url(#bf-gold-grad)"
        strokeOpacity="0.6"
        strokeWidth="1.2"
      />
      {/* Interlaced B + F Monogram with Crown Accent */}
      <path
        d="M20 17.5H31.8C36.4 17.5 39.2 20 39.2 23.9C39.2 26.8 37.5 28.8 34.7 29.8C38.2 30.6 40.5 33.1 40.5 36.7C40.5 41.3 36.9 44.5 31.3 44.5H20V17.5Z"
        stroke="url(#bf-gold-grad)"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M20 30.1H31.5"
        stroke="url(#bf-gold-grad)"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M35.5 21.5H47"
        stroke="url(#bf-gold-grad)"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M35.5 21.5V47"
        stroke="url(#bf-gold-grad)"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M35.5 33H44"
        stroke="url(#bf-gold-grad)"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      {/* Subtle star-crown dot above monogram */}
      <circle cx="35.5" cy="14" r="1.9" fill="#E4C994" />
      <defs>
        <linearGradient
          id="bf-gold-grad"
          x1="16"
          y1="14"
          x2="48"
          y2="50"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#F2DBAF" />
          <stop offset="0.5" stopColor="#C69F5D" />
          <stop offset="1" stopColor="#9C7638" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Logo({ tone = 'light', compact = false }) {
  return (
    <span className={`brand-logo brand-logo--${tone}`}>
      <LogoMark size={compact ? 36 : 42} />
      <span className="brand-logo-text">
        <span className="brand-logo-name">Blessed Fingaz</span>
        <span className="brand-logo-sub">Hair Salon · Cary, NC</span>
      </span>
    </span>
  );
}
