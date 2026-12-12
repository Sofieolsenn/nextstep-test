import { ArrowUpRight } from "lucide-react"
import Tag from "../../atoms/Tag/Tag"
import "./ResourceCard.css"

// The ways a card can tilt, and the global CSS classes they use (see index.css)
const tilts = {
  left: "tilt-left",
  right: "tilt-right",
  none: "",
}

// A card for a resource, for example:
// <ResourceCard icon={BookOpen} type="Guide" category="CV" title="..." onClick={...} tilt="right" />
// The pages for each resource are not made yet, so for now onClick opens a modal (see ResourcesPage).
// icon is a lucide icon, type is shown in a Tag, and category is the small text next to the tag.
function ResourceCard({ icon, type, category, title, onClick, tilt = "none" }) {
  // A component must start with a capital letter to be used in JSX, so the icon is renamed here
  const Icon = icon

  // The CSS classes: "resource-card" + the tape + the tilt, for example "resource-card taped tilt-left"
  const className = "resource-card taped " + tilts[tilt]

  return (
    // The whole card is a button, so it can be clicked anywhere and used with the keyboard
    <button type="button" className={className} onClick={onClick}>
      <div className="resource-card-icons">
        <Icon />
        {/* The arrow shows that the card can be clicked */}
        <ArrowUpRight className="resource-card-arrow" />
      </div>

      {/* A span and not an h3, because a heading is not allowed inside a button */}
      <span className="resource-card-title">{title}</span>

      <div className="resource-card-meta">
        <Tag variant="medium" size="sm">{type}</Tag>
        <span className="small-text">{category}</span>
      </div>
    </button>
  )
}

export default ResourceCard
