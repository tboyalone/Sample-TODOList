import React, { useState } from 'react'
import { Check } from 'lucide-react'

const App = () => {

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  
  const [newTask, setNewTask] = useState('');

  const [filter, setFilter] = useState('all');

  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') {
      return true;
    } else if (filter === 'pending') {
      return !task.completed;
    } else if (filter === 'completed') {
      return task.completed;
    }
  });

  const updatedStorage = (updateItem) => {
    setTasks(updateItem)
    localStorage.setItem('tasks', JSON.stringify(updateItem))
  };

  return (
    <div className="flex flex-col items-center max-w-md mt-10 m-auto hover:shadow-lg rounded-lg  bg-white pb-5">
      <h2 className="text-3xl font-bold text-center">TODO List</h2>
      <div className="mt-4 flex">
        <input
          type="text"
          placeholder="Add a new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          className="border border-gray-300 rounded-md p-2 mr-2 w-50 md:w-80"
        ></input>
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 hover:shadow hover:cursor-pointer"
          onClick={() => {
            if (newTask.trim() !== "") {
              updatedStorage([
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

      <div className="mt-6 w-96 flex flex-col md:flex-row items-center justify-center">
        <button
          className={`${
            filter === "all"
              ? "bg-gray-300 text-black px-4 py-2 rounded-md mr-2 my-2 hover:bg-gray-400 hover:shadow hover:cursor-pointer"
              : "bg-blue-500 text-white px-4 py-2 rounded-md mr-2 my-2 hover:bg-blue-600 hover:shadow hover:cursor-pointer"
          }`}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={`${
            filter === "pending"
              ? "bg-gray-300 text-black px-4 py-2 rounded-md mr-2 my-2 hover:bg-gray-400 hover:shadow hover:cursor-pointer"
              : "bg-blue-500 text-white px-4 py-2 rounded-md mr-2 my-2 hover:bg-blue-600 hover:shadow hover:cursor-pointer"
          }`}
          onClick={() => setFilter("pending")}
        >
          Pending
        </button>
        <button
          className={`${
            filter === "completed"
              ? "bg-gray-300 text-black px-4 py-2 rounded-md mr-2 my-2 hover:bg-gray-400 hover:shadow hover:cursor-pointer"
              : "bg-blue-500 text-white px-4 py-2 rounded-md mr-2 my-2 hover:bg-blue-600 hover:shadow hover:cursor-pointer"
          }`}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
        {
        filteredTasks.length > 0 ? (
          <button
            className="bg-red-500 text-white px-4 py-2 rounded-md mr-2 my-2 hover:bg-red-600 hover:shadow hover:cursor-pointer"
            onClick={() => updatedStorage([])}
          >
            Clear
          </button>
        ) : 
        (null)
        }
      </div>
      <div className="mt-6 w-96">
        {filteredTasks.length === 0 && (
          <p className="text-gray-500 text-center">No tasks found!</p>
        )}
        <ul className="space-y-2">
          {filteredTasks.map((task) => (
            <li className="flex justify-between items-center border-b border-gray-300 py-2">
              <span>{task.text}</span>
              {!task.completed ? null : <Check />}
              <div>
                <button
                  className="bg-green-500 text-white px-2 py-1 rounded-md mr-2 hover:bg-green-600 hover:shadow hover:cursor-pointer"
                  key={task.id}
                  onClick={() => {
                    updatedStorage(
                      tasks.map((t) =>
                        t.id === task.id ? { ...t, completed: !t.completed } : t
                      )
                    );
                  }}
                >
                  {task.completed ? "Undo" : "Complete"}
                </button>
                <button
                  className="bg-red-500 text-white px-2 py-1 rounded-md hover:bg-red-600 hover:shadow hover:cursor-pointer"
                  onClick={() =>
                    updatedStorage(tasks.filter((t) => t.id !== task.id))
                  }
                >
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
