import {useState} from "react";

const AddTask = ({ onAdd }) => {
    const [description, setDescription] = useState("");
  
    const handleSubmit = (e) => {
      e.preventDefault();
      const trimmed = description.trim();
      if (!trimmed) return;
      onAdd(trimmed);
      setDescription("");
    };
  
    return (
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px", display: "flex" }}>
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="New task..."
          style={{ flex: 1, padding: "6px", marginRight: "8px" }}
        />
        <button type="submit">Add</button>
      </form>
    );
  };
  
  export default AddTask;