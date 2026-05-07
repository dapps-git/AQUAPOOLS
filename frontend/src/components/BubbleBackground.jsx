import React from 'react';

const BubbleBackground = () => {
  const bubbles = Array.from({ length: 20 }, (_, i) => i);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[0]">
      <div className="bubble-container">
        {bubbles.map(i => <div key={i} className="bubble" />)}
      </div>
      <div className="absolute inset-0 pointer-events-none">
        <div className="water-wave opacity-60"></div>
        <div className="water-wave opacity-40 animation-delay-2000"></div>
        <div className="water-wave opacity-20 animation-delay-4000"></div>
      </div>
    </div>
  );
};

export default BubbleBackground;
