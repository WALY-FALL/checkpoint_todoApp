import Task from "./Task";
const ListTask = ({ tasks, onToggle, onDelete, onEdit }) => {
    if (!tasks.length) return <p>No tasks found!</p>;
  
    return (
      <div>
        {tasks.map((task) => (
          <Task
            key={task.id}
            task={task}
            onToggle={onToggle}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </div>
    );
  };
  export default ListTask;