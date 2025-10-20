import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [task, setTask] = useState([]);
  const [input, setInput] = useState("");
  console.log(input, task);
  const deleteTask = (indexToDelete) => {
    const newTasks = task.filter((_, index) => index !== indexToDelete);
    setTask(newTasks);
  }
  return (
    <>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a new task"
      />
      <button
        onClick={() => {
          setTask([...task, input]);
          setInput("");
        }}
      >
        Add Task
      </button>
      <ul>
        {task.map((t, index) => (
          <li key={index}>{t}
          <button onClick={() => deleteTask(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
