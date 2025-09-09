import React, { useState, useRef } from 'react';

function SmartCounter() {
  const [count, setCount] = useState(0);
  const [clicks, setClicks] = useState(0);
  const timerRef = useRef(null);

  const handleIncrement = () => {
    setClicks(prev => prev + 1);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setClicks(0);
    }, 2000);

    if (clicks + 1 === 3) {
      setCount(prev => prev + 10);
      setClicks(0);
      clearTimeout(timerRef.current);
    } else {
      setCount(prev => prev + 1);
    }
  };

  const handleDecrement = () => setCount(prev => prev - 1);

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={handleIncrement}>+</button>
      <button onClick={handleDecrement}>-</button>
    </div>
  );
}

export default SmartCounter;
