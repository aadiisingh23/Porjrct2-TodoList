import { nanoid } from 'nanoid'
import React, { useState } from 'react'

const App = () => {
  const [title, setTitle] = useState(' ')
  const [todo, setTodo] = useState([])

  const handleTodo = () => {
    let newTodo = [...todo, { id: nanoid(), title: title, completed: false }]
    setTodo(newTodo)
    setTitle('')
  }

  const deleteTodo = (id) => {
    let filterTodo = todo.filter((data) => data.id !== id)
    setTodo(filterTodo)
  }

  const toggleTodo = (id)=>{
    let updateTodo = todo.map((data)=> data.id === id ? {...data,completed: !(data.completed)}:data)
    setTodo(updateTodo)
  }

  return (
    <div className="min-h-screen bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 flex items-center flex-col gap-7 pt-10">
      <h2 className="my-4 text-6xl font-extrabold text-white drop-shadow-lg">
        ✨ Todo List
      </h2>

      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Enter todo..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
         className="w-72 p-3 rounded-lg border-2 border-white/40 bg-white/80 backdrop-blur-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-400 shadow-md"

        />
        <button
          onClick={handleTodo}
          className="px-6 py-3 bg-yellow-400 text-black font-bold rounded-lg shadow-md hover:bg-yellow-500 transition-all duration-300"
        >
          Add
        </button>
      </div>

      <ul className="w-full max-w-md space-y-4">
        {todo.map((item) => (
          <li
            key={item.id}
            className="flex items-center justify-between bg-white/80 backdrop-blur-sm p-4 rounded-lg shadow-md hover:scale-[1.02] transition-transform duration-200"
          >
            <div className="flex items-center gap-3">
              <input type="checkbox" className="h-5 w-5 accent-green-500" checked={item.completed} onChange={() => toggleTodo(item.id)} />
              <span className={`text-lg font-medium ${item.completed? 'line-through text-gray-500':'text-gray-700'}`}>
                {item.title}
              </span>
            </div>
            <button
              type="submit"
              onClick={() => deleteTodo(item.id)}
              className="ml-2 px-4 py-2 bg-red-400 text-white rounded-md shadow hover:bg-red-500 transition-all duration-300"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App