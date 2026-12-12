import { Link } from "react-router"
import { ArrowRight } from "lucide-react"
import PublicHeader from "../components/organisms/PublicHeader/PublicHeader"
import "./LandingPage.css"

function LandingPage() {
  return (
    <main className="landing">
      {/* The text in the browser tab. React 19 moves it into <head> by itself */}
      <title>NextStep</title>

      {/* The header is outside the hero, so it can stay at the top while the whole page scrolls */}
      <PublicHeader />

      {/* What the platform is and the way in. It fills the screen, so the text is in the middle */}
      <section className="landing-hero">
        <div className="landing-hero-content">
          {/* A gray box as a placeholder for an app icon */}
          <div className="landing-icon" aria-hidden="true"></div>

          <h1 className="landing-title">Your roadmap into tech.</h1>
          <p className="landing-lead">Discover your next steps, track your progress, and prepare for your first tech job in Denmark.</p>

          <div className="landing-buttons">
            <Link to="/signup" className="button button-primary">
              Get started <ArrowRight />
            </Link>
            {/* A normal link, because it goes to the preview of the app further down */}
            <a href="#preview" className="button button-light">
              Learn more <ArrowRight />
            </a>
          </div>
        </div>
      </section>

      {/* A box that looks like a browser window, as a placeholder for a screenshot of the app.
          Only its top is seen at the bottom of the first screen */}
      <div className="landing-window" id="preview">
        <div className="landing-window-dots" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </main>
  )
}

export default LandingPage
