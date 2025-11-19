import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function TimerExample() {
  const [seconds, setSeconds] = useState(10);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const goHome = () => {
    navigate("/"); // Navigate to the home route
  };

  const containerStyle = {
    textAlign: "center",
    padding: "20px",
    backgroundColor: "#f9f9f9",
    minHeight: "100vh",
  };

  const buttonStyle = {
    backgroundColor: "#3B82F6",
    color: "white",
    border: "none",
    borderRadius: "6px",
    padding: "10px 16px",
    marginTop: "20px",
    cursor: "pointer",
  };

  return (
    <div style={containerStyle}>
      <h2>Timer</h2>
      <p>{seconds}</p>

      <button style={buttonStyle} onClick={goHome}>
        Go Home
      </button>
    </div>
  );
}
