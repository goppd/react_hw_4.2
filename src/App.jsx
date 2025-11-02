import "./App.css";
import { useState } from "react";
import MathQuiz from "./components/MathQuiz .jsx";

function App() {
  // const [showQuiz, setShowQuiz] = useState(true);
  return (
    <div className="App">
      <h1>Math Quiz</h1>
      <MathQuiz />
    </div>
  );
}

export default App;
