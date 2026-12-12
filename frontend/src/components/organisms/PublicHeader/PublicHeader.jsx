import { Link } from "react-router"
import "./PublicHeader.css"

// The top of the public pages: the landing page, login and signup, for example <PublicHeader />
function PublicHeader() {
  return (
    <header className="public-header">
      {/* The logo box and the name go back to the landing page */}
      <Link to="/" className="public-header-logo">
        <span className="public-header-logo-box"></span>
        NextStep
      </Link>

      <nav className="public-header-account">
        <Link to="/login" className="public-header-link">Log in</Link>
        {/* A link styled as the primary button, because it leads to another page */}
        <Link to="/signup" className="button button-primary">Try the platform</Link>
      </nav>
    </header>
  )
}

export default PublicHeader
