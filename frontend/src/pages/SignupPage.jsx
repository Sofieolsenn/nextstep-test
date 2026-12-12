import { Link } from "react-router"
import PublicHeader from "../components/organisms/PublicHeader/PublicHeader"
import SignupForm from "../components/organisms/forms/SignupForm"
import InfoCard from "../components/molecules/InfoCard/InfoCard"
import "./AuthPage.css"

// Notes for the exam about what is not built yet. They are shown next to the form
const notes = [
  {
    number: "01",
    title: "Not built yet: email check",
    text: "When you sign up, your account goes straight into the database. If the scope was bigger, I would send an email with a link, so the user has to confirm their email address before they can log in.",
    tilt: "right",
  },
  {
    number: "02",
    title: "How it would be done",
    text: "I built this in an earlier exam project. At signup, a uuid4 key was saved with the user, and Flask sent an email with a link containing the key. Clicking the link removed the key and saved the time of verification. Users with a key could not log in.",
    tilt: "left",
  },
]

function SignupPage() {
  return (
    <div className="auth">
      {/* The text in the browser tab. React 19 moves it into <head> by itself */}
      <title>Sign up | NextStep</title>

      <PublicHeader />

      {/* The form in a white card in the middle of the page, with the notes next to it */}
      <main className="auth-main auth-main-with-notes">
        <div className="auth-card">
          <h1 className="auth-title">Sign up</h1>
          <p className="auth-subtitle">Create your account and take the first step towards your tech career.</p>
          <hr className="auth-divider" />
          <SignupForm />
          <p className="auth-switch">Already have a user? <Link to="/login">Log in here.</Link></p>
        </div>

        {/* One InfoCard for each note in the list above */}
        <div className="auth-notes">
          {notes.map((note) => (
            <InfoCard
              key={note.number}
              number={note.number}
              title={note.title}
              text={note.text}
              tilt={note.tilt}
            />
          ))}
        </div>
      </main>
    </div>
  )
}

export default SignupPage
