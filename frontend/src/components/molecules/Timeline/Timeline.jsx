import "./Timeline.css"

const statusLabels = {
  completed: "Completed",
  current: "Current",
  up_next: "Up next",
  available: "Available",
}

function Timeline({ steps }) {
  let currentIndex = steps.findIndex((step) => step.status === "current")
  if (currentIndex === -1) currentIndex = steps.length

  return (
    // <> </> groups the timeline and the hint without adding an extra element to the page
    <>
      {/* The outer box scrolls sideways on small screens, so the whole white timeline keeps its size */}
      <div className="timeline-scroll">
        <ol className="timeline">
          {steps.map((step, index) => (
            <li
              key={step.step_pk}
              className="timeline-step"
            >
              {/* The line to the next step. The last step has no line */}
              {index < steps.length - 1 && (
                <span className={index < currentIndex ? "timeline-line timeline-line-filled" : "timeline-line"} />
              )}

              {/* The circle with the number, for example "01". Its color comes from the status, for example "timeline-circle-current".
                  The circle is a link to the card of this step further down on the page, for example "#step-2".
                  It works like "Back to top": the browser scrolls to the element with that id.
                  aria-label tells screen readers where the link goes, because "01" alone does not say much */}
              <a
                href={"#step-" + step.step_number}
                className={"timeline-circle timeline-circle-" + step.status}
                aria-label={"Go to " + step.step_title}
                // aria-current tells screen readers which step is the current one. The other steps do not get it
                aria-current={step.status === "current" ? "step" : undefined}
              >
                {String(step.step_number).padStart(2, "0")}
              </a>

              <p className="timeline-title">{step.step_title}</p>
              <p className="timeline-status">{statusLabels[step.status]}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Only shown on tablets and phones, where the timeline scrolls */}
      <p className="timeline-hint">Scroll sideways to see the timeline</p>
    </>
  )
}

export default Timeline
