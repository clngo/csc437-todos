import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrashCan } from '@fortawesome/free-solid-svg-icons'

function TodoItem({ id, name, isComplete, onToggleCompleted, onDeleteTask }) {
  return (
    <li className="flex items-center justify-between py-1">
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={isComplete}
          onChange={() => onToggleCompleted(id)}
        />
        {name}
      </label>
      <button
        type="button"
        className="text-slate-500"
        onClick={() => onDeleteTask(id)}
        aria-label={`Delete ${name}`}
      >
        <FontAwesomeIcon icon={faTrashCan} title={`Delete ${name}`} />
      </button>
    </li>
  )
}

export default TodoItem
