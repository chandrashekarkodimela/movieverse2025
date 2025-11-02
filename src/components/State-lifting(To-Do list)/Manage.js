import React from "react";
import AddTask from "./AddTask";
import TaskList from "./TaskList";
import { useState } from "react";
function Manage() {
  let [tasks, setTasks] = useState([]);

  return (
    <div className="manage-tasks container my-4">
      <h1 className="text-center text-primary mb-4">To-Do List</h1>
      <AddTask setTask={setTasks} tasks={tasks}/>
      <TaskList tasks={tasks} />
    </div>
  );
}
export default Manage;