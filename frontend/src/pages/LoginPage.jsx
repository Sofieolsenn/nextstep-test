import { useState } from "react"
import { Link, useLocation } from "react-router"
import PublicHeader from "../components/organisms/PublicHeader/PublicHeader"
import LoginForm from "../components/organisms/forms/LoginForm"
import Toast from "../components/molecules/Toast/Toast"
import "./AuthPage.css"

function LoginPage() {
  // A message sent along from another page, for example "You have logged out" after logout
  const location = useLocation()
  const [toastMessage, setToastMessage] = useState(location.state?.toast ?? null)

  return (
    <div className="auth">
      {/* The text in the browser tab. React 19 moves it into <head> by itself */}
      <title>Log in | NextStep</title>

      <PublicHeader />

      <main className="auth-main">
        <div className="auth-card">
          <h1 className="auth-title">Welcome back</h1>
          <p className="auth-subtitle">Enter your email address and password below to log in.</p>
          <hr className="auth-divider" />

          {/* The form also has the "Forgot your password?" link and its modal */}
          <LoginForm />

          <p className="auth-switch">Don't have a user? <Link to="/signup">Sign up here.</Link></p>
        </div>
      </main>

      {toastMessage && (
        <Toast variant="neutral" message={toastMessage} onClose={() => setToastMessage(null)} />
      )}
    </div>
  )
}

export default LoginPage
