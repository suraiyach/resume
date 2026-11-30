import React from 'react';

interface BlushBowProps {
  className?: string;
  size?: number;
  rotate?: number;
  style?: React.CSSProperties;
}

export const BlushBow: React.FC<BlushBowProps> = ({
  className = '',
  size = 64,
  rotate = 0,
  style = {}
}) => {
  return (
    <div
      className={`blush-bow-wrapper ${className}`}
      style={{
        display: 'inline-block',
        width: size,
        height: size * (140 / 160),
        transform: rotate ? `rotate(${rotate}deg)` : undefined,
        transformOrigin: 'center center',
        pointerEvents: 'none',
        userSelect: 'none',
        ...style
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 160 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: '100%', overflow: 'visible' }}
      >
        <defs>
          <linearGradient id="bowGradLeft" x1="20" y1="10" x2="70" y2="70" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fff0f5" />
            <stop offset="45%" stopColor="#f8c4d6" />
            <stop offset="100%" stopColor="#ee9eb7" />
          </linearGradient>
          <linearGradient id="bowGradRight" x1="140" y1="10" x2="90" y2="70" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fff0f5" />
            <stop offset="45%" stopColor="#f8c4d6" />
            <stop offset="100%" stopColor="#ee9eb7" />
          </linearGradient>
          <linearGradient id="bowKnot" x1="70" y1="35" x2="90" y2="65" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fae0ea" />
            <stop offset="50%" stopColor="#f3afc5" />
            <stop offset="100%" stopColor="#df8ba6" />
          </linearGradient>
          <linearGradient id="tailLeft" x1="65" y1="55" x2="30" y2="135" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f7bfd3" />
            <stop offset="70%" stopColor="#f1a3be" />
            <stop offset="100%" stopColor="#e58aa8" />
          </linearGradient>
          <linearGradient id="tailRight" x1="95" y1="55" x2="130" y2="135" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f7bfd3" />
            <stop offset="70%" stopColor="#f1a3be" />
            <stop offset="100%" stopColor="#e58aa8" />
          </linearGradient>
          <filter id="bowShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="3.5" floodColor="#d27290" floodOpacity="0.28" />
          </filter>
        </defs>

        <g filter="url(#bowShadow)">
          {/* Flowing Tails */}
          <path
            d="M74 58 C65 85 40 105 32 132 C45 125 55 126 62 134 C72 108 81 85 82 58 Z"
            fill="url(#tailLeft)"
            stroke="#e588a7"
            strokeWidth="0.8"
            strokeLinejoin="round"
          />
          <path
            d="M74 58 C68 85 48 108 42 129"
            stroke="#d87394"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.55"
          />

          <path
            d="M86 58 C95 85 120 105 128 132 C115 125 105 126 98 134 C88 108 79 85 78 58 Z"
            fill="url(#tailRight)"
            stroke="#e588a7"
            strokeWidth="0.8"
            strokeLinejoin="round"
          />
          <path
            d="M86 58 C92 85 112 108 118 129"
            stroke="#d87394"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.55"
          />

          {/* Left Loop */}
          <path
            d="M77 50 C68 28 38 10 18 24 C2 36 8 68 45 66 C62 65 74 55 77 50 Z"
            fill="url(#bowGradLeft)"
            stroke="#e27f9f"
            strokeWidth="1"
          />
          <path
            d="M74 49 C55 36 34 26 23 35 C15 42 20 62 48 58"
            fill="none"
            stroke="#d87394"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.6"
          />
          <path
            d="M35 22 C48 18 64 28 72 45"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.8"
          />

          {/* Right Loop */}
          <path
            d="M83 50 C92 28 122 10 142 24 C158 36 152 68 115 66 C98 65 86 55 83 50 Z"
            fill="url(#bowGradRight)"
            stroke="#e27f9f"
            strokeWidth="1"
          />
          <path
            d="M86 49 C105 36 126 26 137 35 C145 42 140 62 112 58"
            fill="none"
            stroke="#d87394"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.6"
          />
          <path
            d="M125 22 C112 18 96 28 88 45"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.8"
          />

          {/* Center Knot */}
          <ellipse cx="80" cy="52" rx="11" ry="13" fill="url(#bowKnot)" stroke="#de7698" strokeWidth="1" />
          <path d="M75 44 C76 50 75 56 73 60" stroke="#c9597f" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
          <path d="M85 44 C84 50 85 56 87 60" stroke="#c9597f" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
          <ellipse cx="79" cy="49" rx="5" ry="3" fill="#ffffff" opacity="0.65" />
        </g>
      </svg>
    </div>
  );
};
