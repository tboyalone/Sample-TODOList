import React, { useState } from 'react'
import { Check } from 'lucide-react'

const App = () => {

  const [tasks, setTasks] = useState([
    { id: 1, text: 'Sample Task 1', completed: false },
    { id: 2, text: 'Sample Task 2', completed: true },
    { id: 3, text: 'Sample Task 3', completed: false },
  ]);
  const [newTask, setNewTask] = useState('');

  const [filter, setFilter] = useState('all');


  return (
    <div className="flex flex-col items-center max-w-md mt-10 m-auto h-screen hover:shadow-lg rounded-lg  bg-white">
      <h2 className="text-3xl font-bold text-center">TODO List</h2>
      <div className="mt-4 flex">
        <input
          type="text"
          placeholder="Add a new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          className="border border-gray-300 rounded-md p-2 mr-2 w-80"
        ></input>
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 hover:shadow hover:cursor-pointer"
          onClick={() => {
            if (newTask.trim() !== "") {
              setTasks([
                ...tasks,
                { id: Date.now(), text: newTask, completed: false },
              ]);
              setNewTask("");
            }
          }}
        >
          Add Task
        </button>
      </div>

      <div className="mt-6 w-96 flex flex-row items-center">
        <button className="bg-blue-500 text-white px-4 py-2 rounded-md mr-2 hover:bg-blue-600 hover:shadow hover:cursor-pointer">
          All Task
        </button>
        <button className="bg-blue-500 text-white px-4 py-2 rounded-md mr-2 hover:bg-blue-600 hover:shadow hover:cursor-pointer">
          Pending
        </button>
        <button className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 hover:shadow hover:cursor-pointer">
          Completed
        </button>
      </div>
      <div className="mt-6 w-96">
        <ul>
          {tasks.map((task) => (
            <li className="flex justify-between items-center border-b border-gray-300 py-2">
              <span>{task.text}</span>
              {!task.completed ? null : <Check />}
              <div>
                <button
                  className="bg-green-500 text-white px-2 py-1 rounded-md mr-2 hover:bg-green-600 hover:shadow hover:cursor-pointer"
                  onClick={() => {
                    setTasks(
                      tasks.map((t) =>
                        t.id === task.id ? { ...t, completed: !t.completed } : t
                      )
                    );
                  }}
                >
                  {task.completed ? "Undo" : "Complete"}
                </button>
                <button className="bg-red-500 text-white px-2 py-1 rounded-md hover:bg-red-600 hover:shadow hover:cursor-pointer" onClick={() => setTasks(tasks.filter((t) => t.id !== task.id))}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App
