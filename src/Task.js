import {useState} from "react";

const Task = ({ task, onToggle, onDelete, onEdit }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [draft, setDraft] = useState(task.description);
  
    const handleSubmit = (e) => {
      e.preventDefault();
      const trimmed = draft.trim();
      if (trimmed && trimmed !== task.description) {
        onEdit(task.id, trimmed);
      }
      setIsEditing(false);
    };
  
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          margin: "8px 0",
          padding: "8px",
          border: "1px solid #ccc",
          borderRadius: "8px",
        }}
      >
        <input
          type="checkbox"
          checked={task.isDone}
          onChange={() => onToggle(task.id)}
        />
  
        <div style={{ flex: 1, marginLeft: "10px" }}>
          {isEditing ? (
            <form onSubmit={handleSubmit} style={{ display: "flex", gap: "6px" }}>
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                autoFocus
                style={{ flex: 1, padding: "4px" }}
              />
              <button type="submit">Save</button>
              <button
                type="button"
                onClick={() => {
                  setDraft(task.description);
                  setIsEditing(false);
                }}
              >
                Cancel
              </button>
            </form>
          ) : (
            <span
              style={{
                textDecoration: task.isDone ? "line-through" : "none",
                cursor: "pointer",
              }}
              onDoubleClick={() => setIsEditing(true)}
            >
              {task.description}
            </span>
          )}
        </div>
  
        {!isEditing && (
          <button onClick={() => onDelete(task.id)} style={{ marginLeft: "10px" }}>
            Delete
          </button>
        )}
      </div>
    );
  };
  export default Task;