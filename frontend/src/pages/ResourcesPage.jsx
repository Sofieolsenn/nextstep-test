import { useState } from "react"
import { BookOpen, FileText, CirclePlay, SquareCheck } from "lucide-react"
import ResourceCard from "../components/molecules/ResourceCard/ResourceCard"
import Modal from "../components/molecules/Modal/Modal"
import "./ResourcesPage.css"

// The resources. They are the same for all users, so they are written here for now.
// The titles are placeholders until the real resources are written.
// The pages for each resource are not made yet, so clicking a card opens a modal that says so.
const resources = [
  { id: 1, icon: BookOpen, type: "Guide", category: "CV", title: "Lorem ipsum dolor sit amet", tilt: "right" },
  { id: 2, icon: FileText, type: "Article", category: "CV", title: "Lorem ipsum dolor sit amet", tilt: "left" },
  { id: 3, icon: BookOpen, type: "Guide", category: "LinkedIn", title: "Lorem ipsum dolor sit amet", tilt: "right" },
  { id: 4, icon: FileText, type: "Article", category: "Portfolio", title: "Lorem ipsum dolor sit amet", tilt: "left" },
  { id: 5, icon: CirclePlay, type: "Video", category: "Interviews", title: "Lorem ipsum dolor sit amet", tilt: "right" },
  { id: 6, icon: SquareCheck, type: "Checklist", category: "Interviews", title: "Lorem ipsum dolor sit amet", tilt: "left" },
]

function ResourcesPage() {
  // The type of the card that was clicked, for example "Guide". null when the modal is closed
  const [clickedType, setClickedType] = useState(null)

  return (
    <main>
      {/* The text in the browser tab. React 19 moves it into <head> by itself */}
      <title>Resources | NextStep</title>

      <h1>Resources</h1>
      <p>Tips and guides from people in the industry. Read them whenever you need them.</p>

      <section className="resources">
        <h2 className="resources-count small-text">All resources · {resources.length}</h2>

        {/* One ResourceCard for each item in the list above */}
        <div className="resources-cards">
          {resources.map((resource) => (
            <ResourceCard
              key={resource.id}
              icon={resource.icon}
              type={resource.type}
              category={resource.category}
              title={resource.title}
              onClick={() => setClickedType(resource.type)}
              tilt={resource.tilt}
            />
          ))}
        </div>
      </section>

      {/* The same modal for all cards. The title shows the type of the card, for example "Guide - coming soon" */}
      {clickedType && (
        <Modal
          title={clickedType + " - coming soon"}
          description="Each card will link to useful resources that are not part of the roadmap. General things that are good to have, like forums, websites and other places to find help. Not tasks to do, but something to look at if you need a bit of inspiration. Later, tasks in the roadmap could also link to these resources, so the two parts work together."
          confirmText="OK"
          cancelText="Cancel"
          onConfirm={() => setClickedType(null)}
          onCancel={() => setClickedType(null)}
        />
      )}
    </main>
  )
}

export default ResourcesPage
