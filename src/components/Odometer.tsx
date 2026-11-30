import React from 'react';

interface OdometerProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  fontSize?: string;
  color?: string;
  outline?: boolean;
}

function smoothstep(min: number, max: number, value: number): number {
  const x = Math.max(0, Math.min(1, (value - min) / (max - min)));
  return x * x * (3 - 2 * x);
}

export const Odometer: React.FC<OdometerProps> = ({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  fontSize = '2.4rem',
  color = 'var(--ink)',
  outline = false,
}) => {
  const formattedStr = value.toFixed(decimals);
  const chars = formattedStr.split('');

  return (
    <span
      className="inline-flex items-center overflow-hidden font-display select-none"
      style={{
        fontSize,
        lineHeight: 1,
        color: outline ? 'transparent' : color,
        WebkitTextStroke: outline ? '2px var(--red)' : 'none',
      }}
    >
      {prefix && <span>{prefix}</span>}
      {chars.map((char, idx) => {
        if (char === '.' || char === ',' || isNaN(Number(char))) {
          return (
            <span key={idx} className="mx-0.5">
              {char}
            </span>
          );
        }

        const digit = Number(char);
        const isLowest = idx === chars.length - 1;
        // Compute mechanical roll translation
        const frac = value % 1;
        const snap = isLowest ? smoothstep(0.55, 1.0, frac) : 0;
        const offset = (digit + snap) * 10; // percentage per digit

        return (
          <span
            key={idx}
            className="relative inline-block h-[1em] w-[0.62em] overflow-hidden"
            style={{ verticalAlign: 'top' }}
          >
            <span
              className="absolute top-0 left-0 flex flex-col transition-transform duration-300 ease-out"
              style={{
                transform: `translateY(-${(digit % 10) * 10}%)`,
              }}
            >
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((d, dIdx) => (
                <span
                  key={dIdx}
                  className="h-[1em] flex items-center justify-center"
                >
                  {d}
                </span>
              ))}
            </span>
          </span>
        );
      })}
      {suffix && <span className="text-[0.65em] ml-1 self-start">{suffix}</span>}
    </span>
  );
};
