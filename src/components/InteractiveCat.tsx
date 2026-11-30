import React, { useState, useRef, useEffect } from 'react';

export const InteractiveCat: React.FC = () => {
  const [transform, setTransform] = useState<string>('rotateY(-10deg) rotateX(2deg)');
  const [bubbleText, setBubbleText] = useState<string>('little desk companion ✳');
  const [isHappy, setIsHappy] = useState<boolean>(false);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const handlePointerMove = (e: MouseEvent) => {
      const bounds = stage.getBoundingClientRect();
      // Relative to center of stage
      const x = (e.clientX - bounds.left) / bounds.width - 0.5;
      const y = (e.clientY - bounds.top) / bounds.height - 0.5;
      // Clamp rotation
      const rotY = Math.max(-25, Math.min(25, x * 36));
      const rotX = Math.max(-15, Math.min(15, -y * 22));
      setTransform(`rotateY(${rotY.toFixed(1)}deg) rotateX(${rotX.toFixed(1)}deg) translateY(-4px)`);
    };

    const handlePointerLeave = () => {
      setTransform('rotateY(-8deg) rotateX(2deg)');
    };

    window.addEventListener('mousemove', handlePointerMove);
    return () => {
      window.removeEventListener('mousemove', handlePointerMove);
    };
  }, []);

  const meowPhrases = [
    'Meow! Suraiya is coding ♡',
    'Purrrrr... 🐾',
    'Ideas into impact! 🚀',
    'Full Stack Cat approved! 🧡',
    'Keep shining! ✨'
  ];

  const handleCatClick = () => {
    setIsHappy(true);
    const nextPhrase = meowPhrases[Math.floor(Math.random() * meowPhrases.length)];
    setBubbleText(nextPhrase);
    setTimeout(() => {
      setIsHappy(false);
    }, 1800);
  };

  return (
    <div
      ref={stageRef}
      className={`cat-stage ${isHappy ? 'cat-purr' : ''}`}
      id="cat-stage"
      aria-label="A small orange 3D cat illustration. Move your pointer over the cat to make it turn."
      role="img"
      onClick={handleCatClick}
      title="Click me for a meow!"
    >
      <div className="cat-shadow"></div>
      <div
        className="cat"
        aria-hidden="true"
        style={{ transform, transition: 'transform 0.15s ease-out' }}
      >
        <svg viewBox="0 0 240 250" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="fur" cx="38%" cy="28%">
              <stop stopColor="#ffd99b" />
              <stop offset="0.62" stopColor="#f4a447" />
              <stop offset="1" stopColor="#d97827" />
            </radialGradient>
            <linearGradient id="ear" x2="0" y2="1">
              <stop stopColor="#f8b2a2" />
              <stop offset="1" stopColor="#ed8d75" />
            </linearGradient>
            <filter id="soft">
              <feGaussianBlur stdDeviation="2" />
            </filter>
          </defs>

          {/* tail sits behind the body */}
          <path
            d="M167 183c45 7 55-31 37-47-12-11-25-2-18 8 5 8 12 2 9-3"
            fill="none"
            stroke="#d97827"
            strokeWidth="18"
            strokeLinecap="round"
          />
          <ellipse cx="118" cy="207" rx="72" ry="14" fill="#a75e36" opacity="0.13" filter="url(#soft)" />

          {/* body */}
          <ellipse cx="119" cy="164" rx="57" ry="64" fill="url(#fur)" />
          <ellipse cx="119" cy="188" rx="33" ry="34" fill="#ffe7c3" />
          <ellipse cx="84" cy="211" rx="19" ry="12" fill="#e58a35" />
          <ellipse cx="151" cy="211" rx="19" ry="12" fill="#e58a35" />

          {/* head and ears */}
          <path d="M61 88 57 33q-1-12 10-5l42 34 57-34q11-7 11 6l-5 54" fill="url(#fur)" />
          <path d="m72 70-2-25 25 19m65 4 2-25-27 19" fill="url(#ear)" />
          <ellipse cx="119" cy="97" rx="66" ry="58" fill="url(#fur)" />

          {/* cheeks */}
          <ellipse cx="86" cy="115" rx="25" ry="20" fill="#ffe2ba" />
          <ellipse cx="151" cy="115" rx="25" ry="20" fill="#ffe2ba" />
          <ellipse cx="88" cy="105" rx="5" ry="7" fill="#49352e" />
          <ellipse cx="150" cy="105" rx="5" ry="7" fill="#49352e" />

          {/* nose & smile */}
          <path d="m113 117 6 5 6-5q-6-6-12 0" fill="#c96d64" />
          <path
            d="M119 122q0 10-9 10m9-10q0 10 9 10"
            fill="none"
            stroke="#754d40"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* whiskers */}
          <path
            d="M82 121 45 115m38 13-34 8m108-15 37-6m-37 13 34 8"
            stroke="#9a6039"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.75"
          />

          {/* fluffy cheek tufts */}
          <path d="m63 110-13-2 9 10-13 1 17 8m111-17 13-2-9 10 13 1-17 8" fill="#e9903b" />
          <path
            d="M93 78q8-9 15 0m13-1q8-8 15 0"
            fill="none"
            stroke="#d78232"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.6"
          />
        </svg>
      </div>

      <span className="cat-note" aria-hidden="true">
        {bubbleText}
      </span>
    </div>
  );
};
