import { useState, useEffect  } from "react";
import { useDispatch } from "react-redux";
import { addTodo, editTodo } from "../features/todo/todoSlice";

export default function AddForm({ editTask, setEditTask, setToast }) {
    const [task, setTask] = useState("");
    const dispatch = useDispatch();

    useEffect(() => {
        setTask(editTask?.task ?? "");
    }, [editTask]);

    const submitHandler = (evt) => {
        evt.preventDefault();

        const trimmedTask = task.trim();
        if (!trimmedTask) return;

        if (editTask) {
            dispatch(editTodo({
                id: editTask.id,
                newTask: trimmedTask
            }));

            setEditTask(null);
            setToast({ message: "Task updated!" });
        } else {
            dispatch(addTodo(trimmedTask));
            setToast({ message: "Task added!" });
        }

        setTask("");
    };

    return (
        <>
        {editTask && <p className="editing-label">Editing task</p>}
        <form className="add-form" onSubmit={submitHandler}>
            <input
                type="text"
                placeholder="Enter a task"
                value={task}
                onChange={(e) => setTask(e.target.value)}
            />
            <button type="submit">
                {editTask ? "Update Task" : "Add Task"}
            </button>
            {editTask && (
                <button
                    type="button"
                    onClick={() => {
                        setEditTask(null);
                        setTask("");
                    }}
                >
                    Cancel
                </button>
            )}
        </form>
        </>
    );
}