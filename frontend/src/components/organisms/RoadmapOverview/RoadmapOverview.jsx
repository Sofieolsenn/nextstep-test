import { useEffect, useState } from "react"
import { ArrowUp } from "lucide-react"
import Timeline from "../../molecules/Timeline/Timeline"
import RoadmapGuide from "../../molecules/RoadmapGuide/RoadmapGuide"
import StepCard from "../../molecules/StepCard/StepCard"
import "./RoadmapOverview.css"

function RoadmapOverview() {
  const [steps, setSteps] = useState([])
  const [loadError, setLoadError] = useState("")

  useEffect(() => {
    fetch("/api/roadmap")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Could not load the roadmap.")
        }

        return response.json()
      })
      .then((data) => setSteps(data))
      .catch(() => {
        setLoadError("Could not load the roadmap. Please reload the page.")
      })
  }, [])

  if (loadError) {
    return <p role="alert">{loadError}</p>
  }

  return (
    <div className="roadmap-overview">
      <div className="roadmap-overview-timeline">
        <Timeline steps={steps} />
      </div>

      <div className="roadmap-overview-content">
        <div className="roadmap-overview-guide">
          <RoadmapGuide />
        </div>

        <div className="roadmap-overview-cards">
          {steps.map((step) => (
            <StepCard key={step.step_pk} step={step} />
          ))}

          <a href="#top" className="roadmap-back-to-top">
            <ArrowUp /> Back to top
          </a>
        </div>
      </div>
    </div>
  )
}

export default RoadmapOverview