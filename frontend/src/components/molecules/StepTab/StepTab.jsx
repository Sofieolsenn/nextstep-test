import StatusTag from "../StatusTag/StatusTag"
import "./StepTab.css"

// One step at the top of the details, for example:
// <StepTab step={step} selected={true} onClick={...} />
// It is a button, because clicking it shows that step
function StepTab({ step, selected, onClick }) {
  return (
    <button
      type="button"
      className={selected ? "step-tab step-tab-selected" : "step-tab"}
      aria-pressed={selected}
      onClick={onClick}
    >
      <span className="step-tab-number">{String(step.step_number).padStart(2, "0")}</span>
      <span className="step-tab-title">{step.step_title}</span>

      {/* The status of the step, for example "Current" */}
      <StatusTag status={step.status} />
    </button>
  )
}

export default StepTab
