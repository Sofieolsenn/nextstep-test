import { Link } from "react-router"
import StatusTag from "../StatusTag/StatusTag"
import "./StepCard.css"

// One card for a step on the roadmap overview, for example:
// <StepCard step={step} />
// The step comes from /api/roadmap.
function StepCard({ step }) {
  return (
    // The id is what the timeline links to, for example "step-2"
    <div className="step-card-item" id={"step-" + step.step_number}>
      {/* The status above the card, for example "Current" */}
      <StatusTag status={step.status} />

      {/* The card. The whole card is a link to the tasks of this step in the details.
          Its border comes from the status, for example "step-card-up_next" */}
      <Link to={"/roadmap?view=details&step=" + step.step_pk} className={"step-card step-card-" + step.status}>
        <div className="step-card-text">
          <p className="step-card-number">{String(step.step_number).padStart(2, "0")}</p>
          <h3>{step.step_title}</h3>
          <p>{step.step_description}</p>
          <p className="step-card-count">{step.completed_count}/{step.tasks.length} tasks</p>
        </div>

        {/* The gray box on the right. An illustration can be added here later */}
        <div className="step-card-image">
          <span>View task</span>
        </div>
      </Link>
    </div>
  )
}

export default StepCard
