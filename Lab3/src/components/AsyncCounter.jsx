import { useState } from 'react';

export default function AsyncCounter() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    // Functional update ensures correct state even if async
    setCount(prevCount => prevCount + 1);
  };

  return (
    <div className="p-4">
      <h1>Count: {count}</h1>
      <button onClick={handleIncrement} className="border p-2 bg-green-500 text-white">
        +1 (Reliable)
      </button>
    </div>
  );
}
