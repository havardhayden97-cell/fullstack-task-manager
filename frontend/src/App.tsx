import { useEffect, useState } from 'react'
import './App.css'

type Task = {
  id: number
  text: string
  completed: boolean
}

function App() {
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState<Task[]>(() => {
    const savedTasks = localStorage.getItem('tasks')
  
    return savedTasks ? JSON.parse(savedTasks) : []
  })

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = () => {
    if (task.trim() === '') return

    const newTask: Task = {
      id: Date.now(),
      text: task,
      completed: false,
    }

    setTasks([...tasks, newTask])
    setTask('')
  }

  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    )
  }

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((item) => item.id !== id))
  }

  return (
    <main>
      <h1>Task Manager</h1>
      <p>Organize your work and get things done.</p>

      <input
        type="text"
        placeholder="Enter a new task"
        value={task}
        onChange={(event) => setTask(event.target.value)}
      />

      <button onClick={addTask}>Add Task</button>

      <ul>
        {tasks.map((item) => (
          <li key={item.id}>
            <span
              style={{
                textDecoration: item.completed
                  ? 'line-through'
                  : 'none',
              }}
            >
              {item.text}
            </span>

            <button onClick={() => toggleTask(item.id)}>
              {item.completed ? 'Undo' : 'Complete'}
            </button>

            <button onClick={() => deleteTask(item.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App