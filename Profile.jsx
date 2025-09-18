import React from "react";
import { useLocation } from "react-router-dom";

export default function Profile() {
  const { state } = useLocation();
  const score = state?.score ?? "No recent score";

  return (
    <div style={{ marginTop: "80px", textAlign: "center" }}>
      <h2>Your Profile</h2>
      <p>Last Score: {score}</p>
    </div>
  );
}
