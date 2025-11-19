import React, { useCallback, useState } from "react";
import TodoItem from "./TodoItem";
import { useNavigate } from "react-router-dom";


export default function UseCallBackExample() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React", completed: false },
    { id: 2, text: "Learn useCallback", completed: false },
    { id: 3, text: "Build a React App", completed: false },
  ]);

  const [count, setCount] = useState(0);
    const navigate = useNavigate();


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

  const toggleTodo = useCallback((id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }, []);

  return (
    <div>
      <div>
        <h2> Todo List with Use Call Back </h2>
      </div>
      <div>
        <h4> Count : {count} </h4>
        <button onClick={() => setCount(count + 1)}> Increment Count </button>
      </div>
      <ul>
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} toggleTodo={toggleTodo} />
        ))}
      </ul>
            <button style={buttonStyle} onClick={goHome}>
        Go Home
      </button>
    </div>
  );
}
