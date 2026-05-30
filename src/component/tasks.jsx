import { Card } from './card.jsx'
import { Input } from './input.jsx'
import { useState, useEffect } from 'react'
import axios from 'axios'

const initialTasks = [
  { id: 1, text: 'This is the first task' },
  { id: 2, text: 'This is the second task' },
  { id: 3, text: 'This is the third task' },
  { id: 4, text: 'This is the fourth task' },
]

export const Tasks = () => {
  const [tasks, setTasks] = useState(initialTasks)

  const fetchTasks = async () => {
    try {
      const response = await axios.get("http://localhost:8080/")
      console.log(response.data)
      setTasks(response.data)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  const addTaskHandler = async (newTask) => {
    try {
      const body = {
        activity_id: Math.random(),
        todo_description: newTask,
      }

      await axios.post("http://localhost:8080/create", body)
      await fetchTasks()
    } catch (error) {
      console.error(error)
    }
  }

  const deleteTaskHandler = (completedId) => {
    setTasks((prev) => prev.filter((task) => task.activity_id !== completedId))
  }

  return (
    <div className="tasks">
      <h1>Tasks</h1>
      <Input onSubmit={addTaskHandler} />
      {tasks.map((task) => (
        <Card
          key={task.activity_id}
          id={task.activity_id}
          text={task.todo_description}
          onComplete={() => deleteTaskHandler(task.activity_id)}
        />
      ))}
    </div>
  )
}