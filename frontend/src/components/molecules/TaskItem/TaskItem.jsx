import { ChevronDown } from "lucide-react"
import Checkbox from "../../atoms/Checkbox/Checkbox"
import "./TaskItem.css"

// One task in the details, for example:
// <TaskItem task={task} disabled={saving} onToggle={() => handleToggleTask(task)} />
// Clicking the title opens and closes the description
function TaskItem({ task, disabled, onToggle }) {
  return (
    <li className="task-item">
      {/* The checkbox is outside <summary>, so screen readers still read it as a checkbox */}
      <Checkbox
        id={"task-" + task.task_pk}
        checked={task.completed}
        disabled={disabled}
        ariaLabel={task.task_title}
        onChange={onToggle}
      />

      <details className="task-item-details">
        <summary>
          <span>
            <span className="task-item-title">{task.task_title}</span>
            <span className="task-item-status">{task.completed ? "Completed" : "Not completed"}</span>
          </span>
          <ChevronDown className="task-item-arrow" aria-hidden="true" />
        </summary>
        <p className="task-item-description">{task.task_description}</p>
      </details>
    </li>
  )
}

export default TaskItem
