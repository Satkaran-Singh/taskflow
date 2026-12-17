// reducers

import { createSlice, nanoid } from '@reduxjs/toolkit'

const savedTodos = localStorage.getItem("todos");

const initialState = {
    todos: savedTodos
        ? JSON.parse(savedTodos)
        : [],
};

export const todoSlice = createSlice({
    name: "todo",
    initialState,
    reducers: {
        addTodo: (state, action) => {
            const newTodo = {
                id: nanoid(),
                task: action.payload,
                isDone: false,
            };
            state.todos.push(newTodo);
        },
        deleteTodo: (state, action) => {
            state.todos = state.todos.filter((todo) => todo.id !== action.payload)
        },
        markAsDone: (state, action) => {
            const todo = state.todos.find((todo) => todo.id === action.payload );
            if(todo){
                todo.isDone = true;
            }
        },
        editTodo: (state, action) => {
            const { id, newTask } = action.payload;
            const todo = state.todos.find((todo) => todo.id === id);
            if (todo) {
                todo.task = newTask;
            }
        },
        clearCompleted: (state) => {
            state.todos = state.todos.filter((todo) => !todo.isDone);
        },
    },
});

export const { addTodo, deleteTodo, markAsDone, editTodo, clearCompleted } = todoSlice.actions;
export default todoSlice.reducer;