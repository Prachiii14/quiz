import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{ marginTop: "80px", textAlign: "center" }}>
      <h1>Welcome to the Quiz!</h1>
      <Link to="/quiz">
        <button>Start Quiz</button>
      </Link>
    </div>
  );
}
