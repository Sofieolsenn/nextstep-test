import Tag from "../../atoms/Tag/Tag"
import "./StepIntro.css"

// The top of the chosen step in the details, for example:
// <StepIntro step={step} />
// It shows the number, how many tasks are done, the title and the description
function StepIntro({ step }) {
  return (
    <div className="step-intro">
      <div className="step-intro-top">
        <p className="step-intro-label">Step {String(step.step_number).padStart(2, "0")}</p>
        <Tag variant="medium" size="sm">{step.completed_count} of {step.tasks.length} done</Tag>
      </div>
      <h2>{step.step_title}</h2>
      <p>{step.step_description}</p>
    </div>
  )
}

export default StepIntro
