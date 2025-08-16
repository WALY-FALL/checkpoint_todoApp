import {useState} from "react";
import AddTask from "./AddTask";
import ListTask from "./ListTask";


const TodoApp = () => {
  const [tasks, setTasks] = useState([
    { id: 1, description: "Learn React", isDone: false },
    { id: 2, description: "Build a Todo App", isDone: true },
  ]);

  const [filter, setFilter] = useState("all"); // all / done / notDone

  const addTask = (description) => {
    const newTask = {
      id: tasks.length ? Math.max(...tasks.map((t) => t.id)) + 1 : 1,
      description,
      isDone: false,
    };
    setTasks([newTask, ...tasks]);
  };

  const toggleTask = (id) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, isDone: !t.isDone } : t)));

  const deleteTask = (id) => setTasks(tasks.filter((t) => t.id !== id));

  const editTask = (id, nextDescription) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, description: nextDescription } : t)));

  // Filter tasks
  const filteredTasks = tasks.filter((t) => {
    if (filter === "done") return t.isDone;
    if (filter === "notDone") return !t.isDone;
    return true; // all
  });

  return (
    <div style={{ maxWidth: "400px", margin: "20px auto" }}>
      <h2>Todo Application</h2>

      <AddTask onAdd={addTask} />

      {/* Filter Buttons */}
      <div style={{ marginBottom: "10px" }}>
        <button onClick={() => setFilter("all")} disabled={filter === "all"}>
          All
        </button>
        <button onClick={() => setFilter("done")} disabled={filter === "done"} style={{ marginLeft: "6px" }}>
          Done
        </button>
        <button onClick={() => setFilter("notDone")} disabled={filter === "notDone"} style={{ marginLeft: "6px" }}>
          Not Done
        </button>
      </div>

      <ListTask
        tasks={filteredTasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onEdit={editTask}
      />
    </div>
  );
};

export default TodoApp;