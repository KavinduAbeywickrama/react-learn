import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function RLifeCycleExample() {
  const [count, setCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    console.log("Component Mounted");

    return () => {
      console.log("Component Unmounted");
    };
  }, []);

  useEffect(() => {
    if (count !== 0) {
      console.log(" component is updated - count is changed to ", count);
    }
  }, [count]);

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
    <div>
      <h2>React Life Cycle Demo</h2>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}> Increment </button>
      <div>
        <button style={buttonStyle} onClick={goHome}>
          Go Home
        </button>
      </div>
    </div>
  );
}
