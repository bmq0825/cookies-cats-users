import { useState } from 'react';

export function CookieClicker() {
  const [score, setScore] = useState(0);

  const handleClick = () => {
    setScore(prevScore => prevScore + 1);
  };

  return (
    <div className='cookie-clicker'>
      <h2>Cookie Clicker</h2>

      <div className='score-display'>Score: {score}</div>

      <button onClick={handleClick} className='cookie-button' aria-label='Click cookie'>
        <span style={{ fontSize: '4rem' }} role='img' aria-label='cookie'>
          🍪
        </span>
      </button>
    </div>
  );
}
