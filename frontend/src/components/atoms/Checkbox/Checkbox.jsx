import "./Checkbox.css"

// A checkbox with its text next to it.
// How to use it: <Checkbox id="task-5" label="Write a short introduction" checked={task.completed} onChange={() => toggleTask(task)} />
// The checkbox only shows if it is ticked and says when it is clicked.
// What should happen (for example calling Flask) is decided where the checkbox is used.
// disabled locks the checkbox, for example while a checkmark is being saved.
// ariaLabel gives the checkbox a name for screen readers when it has no label next to it.
function Checkbox({ id, label, checked, onChange, disabled = false, ariaLabel }) {
  return (
    <div className="checkbox">
      <input id={id} type="checkbox" checked={checked} onChange={onChange} disabled={disabled} aria-label={ariaLabel} />
      {/* The label is optional: without it, only the box is shown, and the text can be made
          where the checkbox is used (connected with htmlFor and the same id) */}
      {label && <label htmlFor={id}>{label}</label>}
    </div>
  )
}

export default Checkbox
