import { useEffect } from "react"
import { useSearchParams } from "react-router"
import RoadmapOverview from "../components/organisms/RoadmapOverview/RoadmapOverview"
import RoadmapDetails from "../components/organisms/RoadmapDetails/RoadmapDetails"
import "./RoadmapPage.css"

function RoadmapPage() {
  // The part of the URL after "?", for example "?view=details" in /roadmap?view=details
  const [searchParams, setSearchParams] = useSearchParams()

  // Which view to show. Without "view" in the URL, for example when coming from the menu, the overview is shown
  const view = searchParams.get("view") ?? "overview"

  // Every time the view changes, go to the top of the page,
  // so the user starts at the top of the overview or the details.
  // "instant" jumps right away. A smooth scroll would be stopped when the page gets shorter,
  // and the user would land at the bottom of the details
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [view])

  let title = "Roadmap overview"
  if (view === "details") {
    title = "Roadmap details"
  }

  return (
    <main>
      {/* The text in the browser tab. React 19 moves it into <head> by itself */}
      <title>{title + " | NextStep"}</title>

      {/* The title on the left and the buttons for overview and details on the right */}
      <div className="roadmap-header">
        <div>
          <h1>{title}</h1>
          <p>Small steps, at your pace. A little more ready with each one.</p>
        </div>

        {/* Tabs to switch between overview and details. aria-pressed tells screen readers which one is selected */}
        <div className="roadmap-tabs">
          <button
            type="button"
            className={view === "overview" ? "roadmap-tab roadmap-tab-selected" : "roadmap-tab"}
            aria-pressed={view === "overview"}
            onClick={() => setSearchParams({ view: "overview" })}
          >
            Overview
          </button>
          <button
            type="button"
            className={view === "details" ? "roadmap-tab roadmap-tab-selected" : "roadmap-tab"}
            aria-pressed={view === "details"}
            onClick={() => setSearchParams({ view: "details" })}
          >
            Details
          </button>
        </div>
      </div>

      {/* The line under the header. It is here, so it is shown in both views */}
      <hr className="roadmap-divider" />

      {view === "overview" && <RoadmapOverview />}
      {view === "details" && <RoadmapDetails />}
    </main>
  )
}

export default RoadmapPage
