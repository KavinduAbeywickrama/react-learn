import React, { useState } from "react";
import TodoItem from "./TodoItem";

export default function VirtualDomDemoExample() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React", completed: false },
    { id: 2, text: "Build a todo App", completed: false },
  ]);

  const [count, setCount] = useState(0);

  const toggleTodo = (id) => {
    setTodos((preTodos) =>
      preTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  console.log("App rendering");

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <div style={{ background: "#f3f3f3", padding: "20px", borderRadius: "8px" }}>
        <h2 style={{ color: "#333", marginBottom: "10px" }}>
          Todo List (Virtual DOM Demo)
        </h2>

        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "15px",
            }}
          >
            <h4 style={{ margin: 0 }}>Counter: {count}</h4>
            <button
              onClick={() => setCount(count + 1)}
              style={{
                padding: "6px 12px",
                background: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Increment
            </button>
          </div>

          <ul style={{ listStyleType: "none", padding: 0 }}>
            {todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                toggleTodo={() => toggleTodo(todo.id)}
              />
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
