import { useState } from "react"
import { useOutletContext } from "react-router"
import QRCode from "react-qr-code"
import Button from "../../atoms/Button/Button"
import FormField from "../../molecules/FormField/FormField"
import Modal from "../../molecules/Modal/Modal"
import Toast from "../../molecules/Toast/Toast"
import "./Form.css"

function MfaSetupForm() {
  const { user, setUser } = useOutletContext()

  const [mfaUri, setMfaUri] = useState(null)
  const [mfaCode, setMfaCode] = useState("")
  const [error, setError] = useState("")
  const [toast, setToast] = useState(null)
  const [showDisableModal, setShowDisableModal] = useState(false)

  async function handleStartSetup() {
    setError("")
    setToast(null)

    try {
      const response = await fetch("/api/mfa/setup", { method: "POST" })
      const data = await response.json()

      if (response.ok) {
        setMfaUri(data.mfa_uri)
      } else {
        setError(data.error)
      }
    } catch {
      setToast({
        variant: "error",
        message: "Could not start two-factor setup. Please try again.",
      })
    }
  }

  async function handleConfirmSetup(event) {
    event.preventDefault()
    setError("")
    setToast(null)

    try {
      const response = await fetch("/api/mfa/confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mfa_code: mfaCode }),
      })
      const data = await response.json()

      if (response.ok) {
        setUser({ ...user, user_mfa_enabled: 1 })
        setMfaUri(null)
        setMfaCode("")
        setToast({ variant: "success", message: "Two-factor authentication is on" })
      } else {
        setError(data.error)
      }
    } catch {
      setToast({
        variant: "error",
        message: "Could not confirm that two-factor authentication was turned on.",
      })
    }
  }

  async function handleDisable() {
    setShowDisableModal(false)
    setError("")
    setToast(null)

    try {
      const response = await fetch("/api/mfa/disable", { method: "POST" })
      const data = await response.json()

      if (response.ok) {
        setUser({ ...user, user_mfa_enabled: 0 })
        setToast({ variant: "success", message: "Two-factor authentication is off" })
      } else {
        setError(data.error)
      }
    } catch {
      setToast({
        variant: "error",
        message: "Could not confirm that two-factor authentication was turned off.",
      })
    }
  }

  const errorMessage = error && <p className="form-error" role="alert">{error}</p>

  let content

  if (user.user_mfa_enabled) {
    content = (
      <div className="form">
        <p className="form-text">
          Two-factor authentication is on. You need a code from your authenticator app when you log in.
        </p>

        {errorMessage}

        <Button variant="light" onClick={() => setShowDisableModal(true)}>
          Turn off
        </Button>

        {showDisableModal && (
          <Modal
            title="Turn off two-factor authentication?"
            description="We recommend keeping it on. Without it, anyone who knows your password can log in to your account."
            confirmText="Turn off"
            cancelText="Cancel"
            onConfirm={handleDisable}
            onCancel={() => setShowDisableModal(false)}
          />
        )}
      </div>
    )
  } else if (mfaUri) {
    content = (
      <form className="form" onSubmit={handleConfirmSetup}>
        <p className="form-text">
          Scan the QR code with your authenticator app, and type the 6-digit code it shows.
        </p>

        <div className="form-qr">
          <QRCode value={mfaUri} size={160} title="QR code for your authenticator app" />
        </div>

        <FormField
          label="Code from your app"
          id="mfa-code"
          value={mfaCode}
          onChange={setMfaCode}
          required
          autoComplete="one-time-code"
        />

        {errorMessage}

        <Button type="submit" variant="primary">Turn on</Button>
      </form>
    )
  } else {
    content = (
      <div className="form">
        <p className="form-text">
          Use an authenticator app, for example Google Authenticator, to get a code when you log in.
        </p>

        {errorMessage}

        <Button variant="primary" onClick={handleStartSetup}>
          Set up two-factor authentication
        </Button>
      </div>
    )
  }

  return (
    <>
      {content}

      {toast && (
        <Toast
          variant={toast.variant}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}
    </>
  )
}

export default MfaSetupForm
