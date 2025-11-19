import { useState } from "react";
import { useDispatch, useSelector } from "react-redux"
import { addTodo, toggleTodo } from "./TodoSlice";

function TodoList() {
    const todos = useSelector((state) => state.todos.items);
    const dispatch = useDispatch();
    const [text, setText] = useState("");

    const handleAddTodo = () => {
        if (text.trim() !== "") {
            dispatch(addTodo(text));
            setText("");
        }
    };

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Enter todo"
                />
                <button
                    onClick={handleAddTodo}
                    style={{
                        padding: "8px 16px",
                        backgroundColor: "#3498db",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                        fontWeight: "bold",
                    }}
                >
                    Add Todo
                </button>
            </div>
            <div>
                <ul>
                    {todos.length === 0 ? (
                        <p>No todos available. Please add some!</p>
                    ) : (
                        todos.map((todo) => (
                            <li
                                key={todo.id}
                                style={{
                                    padding: "8px",
                                    backgroundColor: "#f9f9f9",
                                    borderRadius: "4px",
                                    margin: "5px 0",
                                    display: "flex",
                                    alignItems: "center",
                                    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                                }}
                            >
                                <input
                                    type="checkbox"
                                    checked={todo.completed}
                                    onChange={() => dispatch(toggleTodo(todo.id))}
                                    style={{ marginRight: "10px" }}
                                />
                                <span
                                    style={{
                                        textDecoration: todo.completed ? "line-through" : "none",
                                        color: todo.completed ? "#95a5a6" : "#2c3e50",
                                        fontWeight: todo.completed ? "normal" : "bold",
                                    }}
                                >
                                    {todo.text}
                                </span>
                            </li>
                        ))
                    )}
                </ul>
            </div>
        </div>
    );
}


export default TodoList;
