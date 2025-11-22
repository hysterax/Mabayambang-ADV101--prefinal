import { useState } from "react";

export default function Home() {
  // State for storing tasks
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState("");

  // Handle input changes
  const handleInputChange = (e) => {
    setTaskInput(e.target.value);
  };

  // Add new task
  const handleAddTask = () => {
    if (taskInput.trim()) {
      setTasks([...tasks, { id: Date.now(), text: taskInput }]);
      setTaskInput(""); // clear input after adding
    }
  };

  // Update existing task
  const handleUpdateTask = (id, newText) => {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, text: newText } : task)));
  };

  // Delete a task
  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="container">
      <h1>Simple To-Do Application</h1>
      
      {/* Input field to create tasks */}
      <input
        type="text"
        value={taskInput}
        onChange={handleInputChange}
        placeholder="Enter a new task"
      />
      <button onClick={handleAddTask}>Add Task</button>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <input
              type="text"
              value={task.text}
              onChange={(e) => handleUpdateTask(task.id, e.target.value)}
            />
            <button onClick={() => handleDeleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>

      <style jsx>{`
        .container {
          padding: 20px;
          max-width: 400px;
          margin: auto;
          background: #f4f4f4;
          border-radius: 10px;
          box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        }
        h1 {
          text-align: center;
        }
        input {
          width: 100%;
          padding: 10px;
          margin-bottom: 10px;
          border: 1px solid #ddd;
          border-radius: 4px;
        }
        button {
          padding: 10px;
          margin-top: 5px;
          background-color: #0070f3;
          color: white;
          border: none;
          border-radius: 4px;
          cursor: pointer;
        }
        button:hover {
          background-color: #005bb5;
        }
        ul {
          list-style-type: none;
          padding: 0;
        }
        li {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin: 10px 0;
        }
        li input {
          width: 75%;
        }
        li button {
          background-color: red;
        }
        li button:hover {
          background-color: #cc0000;
        }
      `}</style>
    </div>
  );
}
