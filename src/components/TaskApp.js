import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask } from "../features/taskSlice";

function TaskApp() {
  const [task, setTask] = useState("");

  const dispatch = useDispatch();

  const tasks = useSelector((state) => state.tasks.taskList);

  const handleAddTask = () => {
    if (task.trim() === "") {
      alert("Task cannot be empty!");
      return;
    }

    dispatch(addTask(task));
    setTask("");
  };

  return (
    <div className="container">
      <h1>Redux Task Manager</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={handleAddTask}>Add Task</button>
      </div>

      <ul>
        {tasks.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default TaskApp;