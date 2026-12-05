import { useState } from "react";
import "./App.css";

const normalizeTitle = (title) => title.trim().toLocaleLowerCase();

const validateTaskTitle = (title, tasks) => {
  const trimmedTitle = title.trim();

  if (!trimmedTitle) {
    return {
      valid: false,
      message: "Please enter a valid task title.",
      title: "",
    };
  }

  if (trimmedTitle.length > 100) {
    return {
      valid: false,
      message: "Task title must be no more than 100 characters.",
      title: trimmedTitle,
    };
  }

  const duplicate = tasks.some(
    (task) => normalizeTitle(task.title) === normalizeTitle(trimmedTitle),
  );

  if (duplicate) {
    return {
      valid: false,
      message: "That task already exists.",
      title: trimmedTitle,
    };
  }

  return { valid: true, message: "", title: trimmedTitle };
};

const createTaskId = (tasks) => {
  let id;

  do {
    id = globalThis.crypto?.randomUUID
      ? globalThis.crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  } while (tasks.some((task) => task.id === id));

  return id;
};

function App() {
  const [tasks, setTasks] = useState([]);
  const [taskName, setTaskName] = useState("");
  const [validationMessage, setValidationMessage] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

  const addTask = (event) => {
    event.preventDefault();

    const result = validateTaskTitle(taskName, tasks);

    if (!result.valid) {
      setValidationMessage(result.message);
      return;
    }

    const task = {
      id: createTaskId(tasks),
      title: result.title,
      completed: false,
      createdAt: Date.now(),
    };

    setTasks((currentTasks) => [task, ...currentTasks]);
    setTaskName("");
    setValidationMessage("");
  };

  const completeTask = (id) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: true } : task,
      ),
    );
  };

  const deleteTask = (id) => {
    if (typeof window === "undefined" || !window.confirm("Delete this task?")) {
      return;
    }

    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== id),
    );
  };

  const handleTaskNameChange = (event) => {
    setTaskName(event.target.value);
    if (validationMessage) {
      setValidationMessage("");
    }
  };

  const filteredTasks = tasks.filter((task) => {
    if (activeFilter === "active") {
      return !task.completed;
    }

    if (activeFilter === "completed") {
      return task.completed;
    }

    return true;
  });

  const emptyMessage =
    activeFilter === "active"
      ? "No active tasks."
      : activeFilter === "completed"
        ? "No completed tasks."
        : "No tasks yet.";

  return (
    <div className="task-app">
      <h1>Task Manager</h1>

      <form className="task-form" onSubmit={addTask}>
        <label htmlFor="task-title">Task title</label>
        <input
          id="task-title"
          type="text"
          placeholder="Enter task"
          value={taskName}
          onChange={handleTaskNameChange}
        />

        <button className="primary-button" type="submit">Add Task</button>
      </form>

      {validationMessage && (
        <p className="validation-message" role="alert" aria-live="polite">
          {validationMessage}
        </p>
      )}

      <div className="filter-bar" role="group" aria-label="Task filters">
        <button
          className={`filter-button${activeFilter === "all" ? " selected" : ""}`}
          type="button"
          aria-pressed={activeFilter === "all"}
          onClick={() => setActiveFilter("all")}
        >
          All Tasks
        </button>
        <button
          className={`filter-button${activeFilter === "active" ? " selected" : ""}`}
          type="button"
          aria-pressed={activeFilter === "active"}
          onClick={() => setActiveFilter("active")}
        >
          Active Tasks
        </button>
        <button
          className={`filter-button${activeFilter === "completed" ? " selected" : ""}`}
          type="button"
          aria-pressed={activeFilter === "completed"}
          onClick={() => setActiveFilter("completed")}
        >
          Completed Tasks
        </button>
      </div>

      {filteredTasks.length === 0 ? (
        <p className="empty-state">{emptyMessage}</p>
      ) : (
        <ul className="task-list">
        {filteredTasks.map((task) => (
          <li className={`task-item${task.completed ? " completed" : ""}`} key={task.id}>
            <div className="task-content">
              <span className="task-title">{task.title}</span>
              <span className="task-status">
                {task.completed ? "Completed" : "Active"}
              </span>
            </div>
            <div className="task-actions">
            {!task.completed && (
              <button
                className="complete-button"
                type="button"
                onClick={() => completeTask(task.id)}
              >
                Complete
              </button>
            )}
            <button
              className="delete-button"
              type="button"
              onClick={() => deleteTask(task.id)}
            >
              Delete
            </button>
            </div>
          </li>
        ))}
        </ul>
      )}
    </div>
  );
}

export default App;