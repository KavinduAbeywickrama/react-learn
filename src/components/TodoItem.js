import { memo } from "react";

function TodoItem({ todo, toggleTodo }) {
  return (
    <li style={{ padding: "6px 0" }}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
      />

      <span
        style={{
          marginLeft: "8px",
          textDecoration: todo.completed ? "line-through" : "none",
          color: todo.completed ? "gray" : "black"
        }}
      >
        {todo.text}
      </span>
    </li>
  );
}

export default memo(TodoItem);
