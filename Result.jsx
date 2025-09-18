import React from "react";
import { useLocation, Link } from "react-router-dom";

export default function Result() {
  const { state } = useLocation();
  const score = state?.score || 0;

  return (
    <div style={{ marginTop: "80px", textAlign: "center" }}>
      <h2>Quiz Completed!</h2>
      <p>Your Score: {score}</p>
      <Link to="/profile" state={{ score }}>
        <button>View Profile</button>
      </Link>
    </div>
  );
}
