import { useState } from "react"
import { useNavigate } from "react-router"
import Button from "../../atoms/Button/Button"
import FormField from "../../molecules/FormField/FormField"
import Modal from "../../molecules/Modal/Modal"
import Toast from "../../molecules/Toast/Toast"
import "./Form.css"

function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loginToast, setLoginToast] = useState("")

  const [mfaRequired, setMfaRequired] = useState(false)
  const [mfaCode, setMfaCode] = useState("")
  const [showForgotModal, setShowForgotModal] = useState(false)

  const navigate = useNavigate()

  async function handleSubmit(event) {
    event.preventDefault()
    setError("")
    setLoginToast("")

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_email: email,
          user_password: password,
        }),
      })

      const data = await response.json()

      if (response.ok && data.mfa_required) {
        setMfaRequired(true)
      } else if (response.ok) {
        navigate("/dashboard")
      } else {
        setError(data.error)
      }
    } catch {
      setLoginToast("Could not complete login. Please try again.")
    }
  }

  async function handleMfaSubmit(event) {
    event.preventDefault()
    setError("")
    setLoginToast("")

    try {
      const response = await fetch("/api/login/mfa", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mfa_code: mfaCode }),
      })

      const data = await response.json()

      if (response.ok) {
        navigate("/dashboard")
      } else {
        setError(data.error)

        // An expired login or too many wrong codes requires a fresh login.
        if (response.status === 401 || response.status === 429) {
          setMfaRequired(false)
          setMfaCode("")
          setPassword("")
        }
      }
    } catch {
      setLoginToast("Could not verify your code. Please try again.")
    }
  }

  return (
    <>
      {mfaRequired ? (
        <form className="form" onSubmit={handleMfaSubmit}>
          <p className="form-text">
            Open your authenticator app, and type the 6-digit code for NextStep.
          </p>

          <FormField
            label="Code from your app"
            id="mfa-code"
            value={mfaCode}
            onChange={setMfaCode}
            required
            autoComplete="one-time-code"
          />

          {error && <p className="form-error" role="alert">{error}</p>}

          <Button type="submit" variant="primary">Log in</Button>
        </form>
      ) : (
        <form className="form" onSubmit={handleSubmit}>
          <FormField
            label="Email"
            id="email"
            type="email"
            value={email}
            onChange={setEmail}
            autoComplete="email"
          />

          <FormField
            label="Password"
            id="password"
            type="password"
            value={password}
            onChange={setPassword}
            autoComplete="current-password"
          />

          <button
            type="button"
            className="form-forgot"
            onClick={() => setShowForgotModal(true)}
          >
            Forgot your password?
          </button>

          {error && <p className="form-error" role="alert">{error}</p>}

          <Button type="submit" variant="primary">Log in</Button>

          {showForgotModal && (
            <Modal
              title="Not available yet"
              description="Resetting a forgotten password was not part of the project scope this time. It would need the platform to send an email with a secure link. If you are logged in, you can change your password on your profile page."
              confirmText="OK"
              cancelText="Cancel"
              onConfirm={() => setShowForgotModal(false)}
              onCancel={() => setShowForgotModal(false)}
            />
          )}
        </form>
      )}

      {loginToast && (
        <Toast
          variant="error"
          message={loginToast}
          onClose={() => setLoginToast("")}
        />
      )}
    </>
  )
}

export default LoginForm