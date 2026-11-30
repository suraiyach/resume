import React, { useEffect, useRef, useState } from 'react';

interface RevealUpProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const RevealUp: React.FC<RevealUpProps> = ({
  children,
  className = '',
  delay = 0,
}) => {
  const elRef = useRef<HTMLDivElement | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (delay > 0) {
            setTimeout(() => setIsRevealed(true), delay);
          } else {
            setIsRevealed(true);
          }
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={elRef}
      className={`reveal-up ${isRevealed ? 'is-revealed' : ''} ${className}`}
    >
      {children}
    </div>
  );
};
