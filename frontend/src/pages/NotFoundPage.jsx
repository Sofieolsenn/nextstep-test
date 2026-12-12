import { useNavigate } from "react-router"
import Button from "../components/atoms/Button/Button"
import "./AuthPage.css"

// Shown when the URL does not match any page, for example /hello
function NotFoundPage() {
  // Used to send the user back to the page they came from
  const navigate = useNavigate()

  return (
    <div className="auth">
      {/* The text in the browser tab. React 19 moves it into <head> by itself */}
      <title>Page not found | NextStep</title>

      {/* A white card in the middle of the page, like the login and signup pages */}
      <main className="auth-main">
        <div className="auth-card">
          <h1 className="auth-title">Page not found</h1>
          <p className="auth-subtitle">The page you are looking for does not exist.</p>

          {/* navigate(-1) goes back one page, like the browser's back button */}
          <Button onClick={() => navigate(-1)}>Go back</Button>
        </div>
      </main>
    </div>
  )
}

export default NotFoundPage
