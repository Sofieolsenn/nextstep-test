import { useEffect, useState } from "react"
import { useSearchParams } from "react-router"
import StepTab from "../../molecules/StepTab/StepTab"
import StepIntro from "../../molecules/StepIntro/StepIntro"
import TaskItem from "../../molecules/TaskItem/TaskItem"
import Toast from "../../molecules/Toast/Toast"
import PrivateNotes from "../PrivateNotes/PrivateNotes"
import "./RoadmapDetails.css"

function RoadmapDetails() {
  const [steps, setSteps] = useState([])
  const [loadError, setLoadError] = useState("")
  const [searchParams, setSearchParams] = useSearchParams()
  const [saving, setSaving] = useState(false)
  const [toastMessage, setToastMessage] = useState(null)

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

  const stepFromUrl = Number(searchParams.get("step"))

  const selectedStep =
    steps.find((step) => step.step_pk === stepFromUrl) ??
    steps.find((step) => step.status === "current") ??
    steps[0]

  async function handleToggleTask(task) {
    setSaving(true)
    setToastMessage(null)

    try {
      let response
      if (task.completed) {
        response = await fetch(`/api/tasks/${task.task_pk}/uncomplete`, { method: "DELETE" })
      } else {
        response = await fetch(`/api/tasks/${task.task_pk}/complete`, { method: "POST" })
      }

      const data = await response.json()

      if (response.ok) {
        setSteps(data)
      } else {
        setToastMessage(data.error)
      }
    } catch {
      setToastMessage("Something went wrong. Please try again.")
    }

    setSaving(false)
  }

  if (loadError) return <p role="alert">{loadError}</p>

  return (
    <div className="roadmap-details">
      {/* The steps and the hint under them */}
      <div>
        {/* One StepTab for each step. Clicking one makes it the selected step */}
        <div className="roadmap-details-steps">
          {steps.map((step) => (
            <StepTab
              key={step.step_pk}
              step={step}
              selected={step.step_pk === selectedStep.step_pk}
              onClick={() => setSearchParams({ view: "details", step: step.step_pk })}
            />
          ))}
        </div>

        {/* Tells the user that the row of steps can scroll */}
        <p className="roadmap-details-hint">Scroll sideways to see all steps</p>
      </div>

      {/* The chosen step on the left and the notes on the right.
          Only shown after the roadmap has been fetched. */}
      {selectedStep && (
        <div className="roadmap-details-content">
          <section className="roadmap-details-card">
            <StepIntro step={selectedStep} />

            {/* The checkboxes are locked while a checkmark is being saved */}
            <ul className="roadmap-details-tasks">
              {selectedStep.tasks.map((task) => (
                <TaskItem
                  key={task.task_pk}
                  task={task}
                  disabled={saving}
                  onToggle={() => handleToggleTask(task)}
                />
              ))}
            </ul>
          </section>

          <PrivateNotes />
        </div>
      )}

      {/* Only shown when saving a checkmark went wrong */}
      {toastMessage && (
        <Toast variant="error" message={toastMessage} onClose={() => setToastMessage(null)} />
      )}
    </div>
  )
}

export default RoadmapDetails