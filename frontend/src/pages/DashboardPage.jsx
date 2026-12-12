import { useOutletContext } from "react-router"
import InfoCard from "../components/molecules/InfoCard/InfoCard"
import "./DashboardPage.css"

// The text on the info cards. It is the same for all users, so it is written here.
// tilt decides which way each card tips over: "left", "right" or "none"
const infoCards = [
  {
    number: "01",
    title: "A roadmap to lean on",
    text: "An overview of recommended steps, from preparing your CV to understanding the Danish recruitment process.",
    tilt: "right",
  },
  {
    number: "02",
    title: "Guidance in every step",
    text: "Each step includes guidance and relevant resources, so you can prepare independently.",
    tilt: "left",
  },
  {
    number: "03",
    title: "No single correct order",
    text: "Everyone's journey is different. Explore at your own pace, focus on what is relevant to you and mark steps as completed.",
    tilt: "right",
  },
]

function DashboardPage() {
  // The logged-in user, shared from ProtectedRoute in App.jsx
  const { user } = useOutletContext()

  // Use the nickname if the user has one, otherwise the full name
  const name = user.user_nickname ?? user.user_fullname

  return (
    <main>
      {/* The text in the browser tab. React 19 moves it into <head> by itself */}
      <title>Dashboard | NextStep</title>

      {/* Placeholder for the user's avatar. aria-hidden, because it is only decoration for now */}
      <div className="dashboard-avatar" aria-hidden="true"></div>
      <h1 className="display">Welcome back, {name}.</h1>
       <p className="dashboard-about-text">
          This platform helps HackYourFuture trainees and graduates prepare for their first tech job in Denmark - Your next little step is waiting when you're ready.
        </p>

        {/* One InfoCard for each item in the list above */}
        <div className="dashboard-info-cards">
          {infoCards.map((card) => (
            <InfoCard
              key={card.number}
              number={card.number}
              title={card.title}
              text={card.text}
              tilt={card.tilt}
            />
          ))}
        </div>
    </main>
  )
}

export default DashboardPage
