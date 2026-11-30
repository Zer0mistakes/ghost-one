import React from 'react';

interface GameIconProps {
  gameId: string;
  size?: number;
}

export const GameIcon: React.FC<GameIconProps> = ({ gameId, size = 20 }) => {
  switch (gameId) {
    case 'rob-run':
      return (
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: size * 0.56,
            lineHeight: 0.85,
            fontStyle: 'italic',
            letterSpacing: '0.02em',
            display: 'inline-block',
            textAlign: 'center',
          }}
        >
          ROB
          <br />
          RUN
        </span>
      );
    case 'arc-raiders':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path d="M12 3L4 21H8.2L12 12L15.8 21H20L12 3Z" fill="currentColor" />
        </svg>
      );
    case 'wardogs':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2L4 6V12C4 16.9 7.4 21.3 12 22.5C16.6 21.3 20 16.9 20 12V6L12 2Z"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path d="M9 10L12 13L15 10" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case 'tarkov':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 4V20M4 12H20" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="12" cy="12" r="2.5" fill="currentColor" />
        </svg>
      );
    case 'delta-force':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path d="M12 3L3 20H21L12 3Z" stroke="currentColor" strokeWidth="2" />
          <path d="M12 10L8.5 17H15.5L12 10Z" fill="currentColor" />
        </svg>
      );
    case 'abi':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path d="M12 3L5 20H10L12 14.5L14 20H19L12 3Z" fill="currentColor" />
        </svg>
      );
    case 'cs2':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="5.5" r="2" fill="currentColor" />
          <path d="M10 9L7 21H10L12 15L14 21H17L14 9H10Z" fill="currentColor" />
        </svg>
      );
    case 'fortnite':
      return (
        <span style={{ fontFamily: 'var(--font-display)', fontSize: size * 0.95, lineHeight: 1 }}>
          F
        </span>
      );
    case 'deadlock':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2" />
          <circle cx="12" cy="12" r="3" fill="currentColor" />
          <path d="M12 2V6M12 18V22M2 12H6M18 12H22" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'squad':
      return (
        <span style={{ fontFamily: 'var(--font-display)', fontSize: size * 0.85, lineHeight: 1 }}>
          SQ
        </span>
      );
    case 'bodycam':
      return (
        <span style={{ fontFamily: 'var(--font-display)', fontSize: size * 0.85, lineHeight: 1 }}>
          BC
        </span>
      );
    case 'dbd':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M5 7V17M9 7V17M13 7V17M17 7V17M3 15L21 9"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'apex':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path d="M12 3L4 19L8 21L12 13L16 21L20 19L12 3Z" fill="currentColor" />
        </svg>
      );
    default:
      return null;
  }
};
