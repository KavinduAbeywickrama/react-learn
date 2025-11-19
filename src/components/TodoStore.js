import todoReducer from "./TodoSlice";
import { configureStore } from "@reduxjs/toolkit";


const todoStore = configureStore({
    reducer: {
        todos: todoReducer,
    },
})

export default todoStore;