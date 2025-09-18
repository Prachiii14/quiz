import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { questions } from "../data";
import QuestionCard from "./QuestionCard";

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const navigate = useNavigate();
  const [direction, setDirection] = useState("next");


  const handleSubmit = (answer) => {
    if (answer === questions[current].correct) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    setDirection("next");
    if (current < questions.length - 1) {
      setCurrent(prev => prev + 1);
    } else {
      navigate("/result", { state: { score } });
    }
  };

  const handlePrev = () => {
    setDirection("prev");
    if (current > 0) setCurrent(prev => prev - 1);
  };

  return (
    <div style={{ marginTop: "80px" }}>
      <QuestionCard
        question={questions[current]}
        index={current}
        direction={direction}
        onPrev={handlePrev}
        onNext={handleNext}
        onSubmit={handleSubmit}
      />

    </div>
  );
}
