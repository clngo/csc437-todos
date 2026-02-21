import { useState } from 'react'

function AddTaskForm({ onNewTask }) {
  const [newTaskName, setNewTaskName] = useState('')

  function handleButtonClicked() {
    onNewTask(newTaskName)
    setNewTaskName('')
  }

  return (
    <div className="flex items-center gap-2">
      <input
        value={newTaskName}
        onChange={(event) => setNewTaskName(event.target.value)}
        placeholder="New task name"
        aria-label="New task name"
        className="w-full rounded border border-slate-400 px-3 py-2"
      />
      <button
        type="button"
        onClick={handleButtonClicked}
        className="rounded bg-blue-600 px-3 py-2 font-medium whitespace-nowrap text-white hover:bg-blue-700 active:bg-blue-800"
      >
        Add task
      </button>
    </div>
  )
}

export default AddTaskForm
