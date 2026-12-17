import { useSelector, useDispatch } from "react-redux";
import AddForm from "./AddForm";
import { deleteTodo, markAsDone, clearCompleted } from "../features/todo/todoSlice";
import { useEffect, useState, useCallback, useRef } from "react";
import "./Todo.css";
import Toast from "./Toast";

export default function Todo() {
    const todos = useSelector((state) => state.todos);
    const [filter, setFilter] = useState("All");
    const [editTask, setEditTask] = useState(null);
    const [toast, setToast] = useState(null);
    const closeToast = useCallback(() => setToast(null), []);
    const formRef = useRef(null);

    const filteredTodos = todos.filter((todo) => {
        if (filter === "Active") return !todo.isDone;
        if (filter === "Completed") return todo.isDone;
        return true;
    });

    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);

    const dispatch = useDispatch();

    const totalTasks = todos.length;

    const completedTasks = todos.filter((todo) => todo.isDone).length;

    const activeTasks = totalTasks - completedTasks;

   const editHandler = (todo) => {
        setEditTask(todo);

        formRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    };

    return (
        <main className="todo-app">
            <div className="app-header">
                <h2>TaskFlow <span>✦</span></h2>
                <p className="subtitle">
                    Turn your plans into progress.
                </p>
            </div>

            <div ref={formRef}>
                <AddForm
                    editTask={editTask}
                    setEditTask={setEditTask}
                    setToast={setToast}
                />
            </div>

            <div className="task-stats">
                <div className="stat-box">
                    <h3>{totalTasks}</h3>
                    <p>Total Tasks</p>
                </div>

                <div className="stat-box">
                    <h3>{activeTasks}</h3>
                    <p>Active Tasks</p>
                </div>

                <div className="stat-box">
                    <h3>{completedTasks}</h3>
                    <p>Completed</p>
                </div>
            </div>

            <div className="filter-buttons">
                {["All", "Active", "Completed"].map((option) => (
                    <button
                        key={option}
                        type="button"
                        className={filter === option ? "selected" : ""}
                        aria-pressed={filter === option}
                        onClick={() => setFilter(option)}
                    >
                        {option}
                    </button>
                ))}
            </div>

            <ul className="todo-list">
                {filteredTodos.length === 0 ? (
                    <p className="empty-message">
                        No tasks found! 🎉
                    </p>
                ) : (
                    filteredTodos.map((todo) => (
                    <li key={todo.id} className="todo-item">
                        <span className={todo.isDone ? "task done" : "task"}>
                            {todo.task}
                        </span>

                        <div className="todo-actions">
                            <button
                                className="done-btn"
                                disabled={todo.isDone}
                                onClick={() => {
                                    dispatch(markAsDone(todo.id));
                                    setToast({ message: "Task completed!" });
                                }}
                            >
                                {todo.isDone ? "Done ✓" : "Done"}
                            </button>
                            <button
                                className="edit-btn"
                                onClick={() => editHandler(todo)}
                            >
                                Edit
                            </button>
                            <button
                                className="delete-btn"
                                onClick={() => {
                                    if (!window.confirm("Delete this task?")) return;

                                    dispatch(deleteTodo(todo.id));

                                    if (editTask?.id === todo.id) {
                                        setEditTask(null);
                                    }

                                    setToast({ message: "Task deleted!" });
                                }}
                            >
                                Delete
                            </button>
                        </div>
                    </li>
                ))
                )}
            </ul>
            {completedTasks > 0 && (
                <button
                    className="clear-btn"
                    onClick={() => {
                        if (!window.confirm("Delete all completed tasks?")) return;

                        dispatch(clearCompleted());

                        if (editTask?.isDone) {
                            setEditTask(null);
                        }

                        setToast({ message: "Completed tasks cleared!" });
                    }}
                >
                    Clear Completed
                </button>
            )}
            <footer className="app-footer">
                <p>
                    Designed & Developed by
                    <span> Satkaran Singh</span>
                </p>
                <small>React Developer | Learning by Building</small>
            </footer>
            <Toast toast={toast} onClose={closeToast} />
        </main>
    );
}