import { useState } from "react";

function Answer({ updatePoints }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    updatePoints(input);
    setInput("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="number"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter your answer"
      />
      <button type="submit">Submit</button>
    </form>
  );
}

export default Answer;
