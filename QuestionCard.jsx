import React, { useEffect, useState } from "react";

export default function QuestionCard({ question, index, onPrev, onNext, onSubmit, direction }) {
  const [selected, setSelected] = useState("");
  const [timeLeft, setTimeLeft] = useState(30);

  useEffect(() => {
    if (direction === "next") {
      setTimeLeft(30);
    }
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [index, direction]);

  return (
    <div style={{ padding: "20px", border: "1px solid #ccc", margin: "20px" }}>
      <h2>Q{index + 1}: {question.text}</h2>
      <p>Time left: {timeLeft}s</p>
      {question.options.map(opt => (
        <div key={opt}>
          <label>
            <input
              type="radio"
              name={`q${index}`}
              value={opt}
              checked={selected === opt}
              onChange={() => setSelected(opt)}
            />
            {opt}
          </label>
        </div>
      ))}
      <div style={{ marginTop: "10px" }}>
        <button onClick={onPrev} disabled={index === 0}>Prev</button>
        <button onClick={() => onSubmit(selected)}>Submit</button>
        <button onClick={onNext}>Next</button>
      </div>
    </div>
  );
}
