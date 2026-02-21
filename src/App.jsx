import { useState } from 'react'
import { nanoid } from 'nanoid'
import './App.css'
import AddTaskForm from './AddTaskForm'
import TodoItem from './TodoItem'
import Modal from './Modal'

const INITIAL_TASK_LIST = [
  { id: 'todo-0', name: 'Eat', isComplete: true },
  { id: 'todo-1', name: 'Sleep', isComplete: false },
  { id: 'todo-2', name: 'Repeat', isComplete: false },
]

function App() {
  const [taskList, setTaskList] = useState(INITIAL_TASK_LIST)
  const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false)

  function addTask(taskName) {
    const name = taskName.trim()
    if (!name) {
      return
    }

    const newTask = {
      id: nanoid(),
      name,
      isComplete: false,
    }

    setTaskList((previousTasks) => [...previousTasks, newTask])
    setIsAddTaskModalOpen(false)
  }

  function toggleTaskCompleted(id) {
    const updatedTasks = taskList.map((task) => {
      if (id === task.id) {
        return { ...task, isComplete: !task.isComplete }
      }

      return task
    })

    setTaskList(updatedTasks)
  }

  function deleteTask(id) {
    const updatedTasks = taskList.filter((task) => task.id !== id)
    setTaskList(updatedTasks)
  }

  return (
    <main className="m-4 max-w-lg">
      <button
        type="button"
        className="mb-4 rounded bg-blue-600 px-3 py-2 font-medium text-white hover:bg-blue-700 active:bg-blue-800"
        onClick={() => setIsAddTaskModalOpen(true)}
      >
        Add Task
      </button>

      <Modal
        headerLabel="Add Task"
        isOpen={isAddTaskModalOpen}
        onCloseRequested={() => setIsAddTaskModalOpen(false)}
      >
        <AddTaskForm onNewTask={addTask} />
      </Modal>

      <section>
        <h1 className="text-xl font-bold">To do</h1>
        <ul>
          {taskList.map((task) => (
            <TodoItem
              key={task.id}
              id={task.id}
              name={task.name}
              isComplete={task.isComplete}
              onToggleCompleted={toggleTaskCompleted}
              onDeleteTask={deleteTask}
            />
          ))}
        </ul>
      </section>
    </main>
  )
}

export default App
