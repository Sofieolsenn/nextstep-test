import { Pencil, Ellipsis } from "lucide-react"
import Tag from "../../atoms/Tag/Tag"
import "./NoteCard.css"

// One private note, for example:
// <NoteCard title="Keep it honest" text="..." tag="Question" date="16 October 2026, 14:56" />
// The notes are static for now, so the icons only show what could be done later and cannot be clicked
function NoteCard({ title, text, tag, date }) {
  return (
    <article className="note-card taped">
      <div className="note-card-top">
        <h3 className="note-card-title">{title}</h3>

        {/* aria-hidden, because the icons cannot be clicked yet */}
        <div className="note-card-icons" aria-hidden="true">
          <Pencil size={18} />
          <Ellipsis size={18} />
        </div>
      </div>

      <p className="note-card-text">{text}</p>
      <Tag variant="medium" size="sm">{tag}</Tag>
      <p className="note-card-date">{date}</p>
    </article>
  )
}

export default NoteCard
