import { useState } from "react";
import Answer from "./Answer.jsx";

function MathQuiz() {
  const [points, setPoints] = useState(0);
  const [a, setA] = useState(Math.floor(Math.random() * 10));
  const [b, setB] = useState(Math.floor(Math.random() * 10));

  const updatePoints = (userAnswer) => {
    const correct = a + b;

    if (Number(userAnswer) === correct) {
      setPoints(points + 1);
      alert("✅ Right!");
    } else {
      setPoints(points - 1);
      alert(`❌ Wrong! ${correct}`);
    }

    setA(Math.floor(Math.random() * 10));
    setB(Math.floor(Math.random() * 10));
  };

  return (
    <div className="quiz-box">
      <h2>Ваши баллы: {points}</h2>
      <p>
        {a} + {b} = ?
      </p>
      <Answer updatePoints={updatePoints} />
    </div>
  );
}
export default MathQuiz;
