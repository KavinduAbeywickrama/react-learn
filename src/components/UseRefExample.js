import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function UseRefExample() {
  const inputRef = React.useRef(null);
  const timerRef = React.useRef(null);
  const navigate = useNavigate();

  const handleClick = () => {
    inputRef.current.focus();
  };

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

  useEffect(() => {
    timerRef.current = setInterval(() => {
      console.log("Timer Running");
    }, 1000);

    return () => {
      clearInterval(timerRef.current);
    };
  }, []);

  return (
    <div>
      <div>
        {" "}
        <input ref={inputRef} type="text" placeholder="Type Something"></input>
        <button onClick={handleClick}> Focus</button>
      </div>
      <div>
        <h3>Timer Is Running, Check Console.....</h3>
      </div>
      <button style={buttonStyle} onClick={goHome}>
        Go Home
      </button>
    </div>
  );
}
