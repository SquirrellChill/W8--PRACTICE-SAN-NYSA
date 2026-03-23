import React, { useState } from "react";

export default function App() {
  const [score, setScore] = useState(0);

  const getScoreBarStyle = () => {
    // 1 - Compute width (score out of 10 → percentage)
    const scoreWidth = `${(score / 10) * 100}%`;

    // 2 - Compute color based on score
    let scoreColor = "#f3bc47"; // default yellow
    if (score >= 8) scoreColor = "green";
    else if (score <= 3) scoreColor = "red";

    // 3 - Return style object
    return {
      width: scoreWidth,
      backgroundColor: scoreColor,
      height: "20px",
    };
  };

  return (
    <div className="score-panel p-5">
      <h1>Lab 6: Progress Bar</h1>

      <small>Enter a score (0 to 10): </small>
      <input
        type="number"
        min="0"
        max="10"
        value={score}
        onChange={(e) => setScore(Number(e.target.value))}
        className="border p-1 ml-2"
      />

      <div className="score-bar border mt-4" style={{ width: "100%", height: "20px" }}>
        <div className="score-bar-value" style={getScoreBarStyle()}></div>
      </div>
    </div>
  );
}
