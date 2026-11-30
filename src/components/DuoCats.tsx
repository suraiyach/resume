import React, { useState } from 'react';

export const DuoCats: React.FC = () => {
  const [loafBubble, setLoafBubble] = useState<string>('loaf mode ♡');
  const [siameseBubble, setSiameseBubble] = useState<string>('curious buddy ✨');
  const [loafBouncing, setLoafBouncing] = useState(false);
  const [siameseBouncing, setSiameseBouncing] = useState(false);

  const loafPhrases = [
    'Loaf mode activated 🍞',
    'Purrrrr... ♡',
    'Cozy & focused ☕',
    'Suraiya is coding! 🌸',
    'Maximum comfort ♡'
  ];

  const siamesePhrases = [
    'Meow! Looking up to you! ✨',
    'Code looks beautiful! 💻',
    'Always curious 🐾',
    'Keep shining, Suraiya! 🌟',
    'Purrfect work ♡'
  ];

  const handleLoafClick = () => {
    setLoafBouncing(true);
    setLoafBubble(loafPhrases[Math.floor(Math.random() * loafPhrases.length)]);
    setTimeout(() => setLoafBouncing(false), 800);
  };

  const handleSiameseClick = () => {
    setSiameseBouncing(true);
    setSiameseBubble(siamesePhrases[Math.floor(Math.random() * siamesePhrases.length)]);
    setTimeout(() => setSiameseBouncing(false), 800);
  };

  return (
    <div className="duo-cats-container" aria-label="Suraiya's two cute cat companions">
      {/* Loafing Ginger Tabby Cat */}
      <div
        className={`duo-cat-card loaf-cat ${loafBouncing ? 'cat-bounce-active' : ''}`}
        onClick={handleLoafClick}
        title="Click to pet the ginger loaf cat!"
      >
        <div className="duo-cat-shadow"></div>
        <img
          src="/cat-loaf.svg"
          alt="Cute loafing ginger tabby cat"
          className="duo-cat-img"
        />
        <span className="duo-cat-tag">{loafBubble}</span>
      </div>

      {/* Curious Tilted-Head Siamese Kitten */}
      <div
        className={`duo-cat-card siamese-cat ${siameseBouncing ? 'cat-bounce-active' : ''}`}
        onClick={handleSiameseClick}
        title="Click to pet the Siamese kitten!"
      >
        <div className="duo-cat-shadow"></div>
        <img
          src="/cat-siamese.svg"
          alt="Cute Siamese kitten tilting head"
          className="duo-cat-img"
        />
        <span className="duo-cat-tag">{siameseBubble}</span>
      </div>
    </div>
  );
};
