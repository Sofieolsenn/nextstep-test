import { Info, ChevronDown } from "lucide-react"
import StatusTag from "../StatusTag/StatusTag"
import "./RoadmapGuide.css"

// The guide on the roadmap overview. It explains the page and the statuses.
// <details> lets the browser open and close it without JavaScript. It is closed when the page opens.
function RoadmapGuide() {
  return (
    <details className="roadmap-guide">
      <summary className="roadmap-guide-header">
        <Info className="roadmap-guide-info" />
        <h2 className="roadmap-guide-title">Guide</h2>
        <ChevronDown className="roadmap-guide-chevron" />
      </summary>

      <div className="roadmap-guide-intro">
        <p className="roadmap-guide-text">This is your overview of your progress. It is only visible to you. The order is optional. It is only a recommendation based on research.</p>
        <p className="roadmap-guide-text">Click "View task" or Details to see the specific tasks for each step.</p>
      </div>

      {/* The same tags as on the step cards, so the guide always shows how they really look */}
      <div className="roadmap-guide-row">
        <StatusTag status="completed" />
        <p className="roadmap-guide-text">You have completed all tasks.</p>
      </div>

      <div className="roadmap-guide-row">
        <StatusTag status="current" />
        <p className="roadmap-guide-text">The first step you have not completed. A good place to continue.</p>
      </div>

      <div className="roadmap-guide-row">
        <StatusTag status="up_next" />
        <p className="roadmap-guide-text">The next step in your journey.</p>
      </div>

      <div className="roadmap-guide-row">
        <StatusTag status="available" />
        <p className="roadmap-guide-text">Available step - they all are.</p>
      </div>
    </details>
  )
}

export default RoadmapGuide
