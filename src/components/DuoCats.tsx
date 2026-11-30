import React, { useState } from 'react';

export const DuoCats: React.FC = () => {
  const [bubbleText, setBubbleText] = useState<string>('cuddling desk companions ♡');
  const [isCuddling, setIsCuddling] = useState<boolean>(false);
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number }[]>([]);

  const phrases = [
    'cuddling desk companions ♡',
    'Purrrrr... best friends cuddling ✨',
    'Snuggled tight & cozy 🌸',
    'Loaf + Kitten cuddle pile ♡',
    'Suraiya is building magic 🚀',
    'Double the cuddles & love 🐾',
    'Purr-fection together ♡'
  ];

  const handleCuddleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsCuddling(true);
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newHeart = { id: Date.now() + Math.random(), x, y };
    setHearts((prev) => [...prev.slice(-6), newHeart]);

    const nextPhrase = phrases[Math.floor(Math.random() * phrases.length)];
    setBubbleText(nextPhrase);

    setTimeout(() => setIsCuddling(false), 700);
  };

  return (
    <div className="cat-stage-duo" aria-label="Two cute cat companions cuddling in the desk position">
      <div
        className={`cat-cuddle-container ${isCuddling ? 'cat-cuddling-active' : ''}`}
        onClick={handleCuddleClick}
        title="Click to give them cuddles!"
      >
        <img
          src="/cuddling-cats.svg"
          alt="Two cute cats cuddling and hugging together under Suraiya's profile"
          className="cuddling-cats-img"
        />

        {/* Floating Heart Bursts on Click */}
        {hearts.map((heart) => (
          <span
            key={heart.id}
            className="cuddle-floating-heart"
            style={{ left: `${heart.x}px`, top: `${heart.y}px` }}
          >
            ♡
          </span>
        ))}
      </div>

      {/* Shared soft ambient contact shadow */}
      <div className="cat-stage-duo-shadow"></div>

      {/* Centered pill badge in the exact original position */}
      <span
        className="cat-stage-duo-note"
        onClick={handleCuddleClick}
        title="Click to hear them purr together!"
      >
        {bubbleText}
      </span>
    </div>
  );
};
