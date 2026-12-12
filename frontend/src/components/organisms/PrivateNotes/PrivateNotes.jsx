import { useState } from "react"
import { Plus, ChevronDown } from "lucide-react"
import NoteCard from "../../molecules/NoteCard/NoteCard"
import Modal from "../../molecules/Modal/Modal"
import "./PrivateNotes.css"

// The notes. They are static for now, so they are written here and are the same for all steps and users
const notes = [
  {
    id: 1,
    title: "Keep it honest",
    text: "I don't need to sound senior. My web project and the way I use feedback are worth talking about.",
    tag: "Question",
    date: "16 October 2026, 14:56",
  },
  {
    id: 2,
    title: "I need to make multiple CVs",
    text: "A CV for different companies.",
    tag: "Idea / reflection",
    date: "18 October 2026, 12:01",
  },
]

// The private notes next to the tasks on roadmap details
function PrivateNotes() {
  // Is the "not built yet" pop-up shown? At the start: no
  const [showModal, setShowModal] = useState(false)

  return (
    // There is no visible heading, so aria-label tells screen readers what this part of the page is
    <section className="private-notes" aria-label="Notes">
      {/* The box for adding a note, at the top. The notes are static for now, so it opens a pop-up that says so */}
      <button type="button" className="private-notes-add" onClick={() => setShowModal(true)}>
        <span className="private-notes-add-icon" aria-hidden="true"><Plus size={22} /></span>
        <span className="private-notes-add-title">Write a note</span>
        <span className="private-notes-add-text">Just so you don't forget the small things.</span>
      </button>

      {/* All notes, hidden until the user opens them. The browser opens and closes it by itself, like the guide */}
      <details className="private-notes-all">
        <summary>
          All notes
          <ChevronDown className="private-notes-arrow" aria-hidden="true" />
        </summary>

        {/* One NoteCard for each note in the list above */}
        <div className="private-notes-list">
          {notes.map((note) => (
            <NoteCard key={note.id} title={note.title} text={note.text} tag={note.tag} date={note.date} />
          ))}
        </div>
      </details>

      {showModal && (
        <Modal
          title="Not built yet"
          description="The notes are static in this version, so a new note cannot be added. If the scope was bigger, each note would be saved in a notes table in the database, with the user and the step it belongs to."
          confirmText="OK"
          onConfirm={() => setShowModal(false)}
          onCancel={() => setShowModal(false)}
        />
      )}
    </section>
  )
}

export default PrivateNotes
