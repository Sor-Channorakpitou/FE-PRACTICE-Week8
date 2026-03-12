import React, { useState } from "react";

export default function App() {
  const [score, setScore] = useState('');

  const getScoreStyle = () => {
    // 1- Compute width
    const scoreWidth = score + '0%';

    // 2- Compute color (optional)
    let scoreColor = score <= 5 ? `rgb(243, 188, 71)` : 'rgb(156, 197, 75)';

    // 3 - Return the style object
    return {
      width: scoreWidth,
      backgroundColor: scoreColor,
    };
  };

  return (
    <>
      <div className="score-panel">
        <h1>My Score in React</h1>

        <small>Enter a score (0 to 10): </small>
        <input type="number" min="0" max="10" 

        onChange={(e) => {
          setScore(e.target.value)
        }}></input>

        <div className="score-">
          <div className="score--value" style={getScoreStyle()}></div>
        </div>
      </div>
    </>
  );
}
