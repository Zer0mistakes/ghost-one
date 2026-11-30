import React from 'react';

interface GhostLogoProps {
  size?: number;
  className?: string;
}

export const GhostLogo: React.FC<GhostLogoProps> = ({ size = 44, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Ghost Cheats"
    >
      <defs>
        <linearGradient id="ghostLogoGrad" x1="32" y1="6" x2="32" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#d8e0ff" />
          <stop offset="55%" stopColor="#98a6ff" />
          <stop offset="100%" stopColor="#5d6bc4" />
        </linearGradient>
      </defs>
      {/* Outer angular hood & cloak */}
      <path
        d="M32 6L12 31L22 39L32 58L42 39L52 31L32 6Z"
        fill="url(#ghostLogoGrad)"
        fillOpacity="0.22"
        stroke="url(#ghostLogoGrad)"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Inner hood void */}
      <path
        d="M32 14L21 29.5L32 45L43 29.5L32 14Z"
        fill="#06080b"
        stroke="rgba(216, 224, 255, 0.7)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Left & right glowing chevron eyes */}
      <path d="M25 27.5L30 29.5L26.5 31.5L25 27.5Z" fill="#ffffff" />
      <path d="M39 27.5L34 29.5L37.5 31.5L39 27.5Z" fill="#ffffff" />
      {/* Lower collar chevrons */}
      <path
        d="M15 35L32 54L49 35"
        stroke="url(#ghostLogoGrad)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
