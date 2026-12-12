import { useState } from "react"
import Button from "../../atoms/Button/Button"
import FormField from "../../molecules/FormField/FormField"
import Toast from "../../molecules/Toast/Toast"
import "./Form.css"

function ChangePasswordForm() {
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [repeatPassword, setRepeatPassword] = useState("")
  const [error, setError] = useState("")
  const [toast, setToast] = useState(null)

  async function handleSubmit(event) {
    event.preventDefault()
    setError("")
    setToast(null)

    if (newPassword !== repeatPassword) {
      setError("The new passwords must match")
      return
    }

    try {
      const response = await fetch("/api/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          current_password: currentPassword,
          user_password: newPassword,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setCurrentPassword("")
        setNewPassword("")
        setRepeatPassword("")
        setToast({ variant: "success", message: "You have changed your password" })
      } else {
        setError(data.error)
      }
    } catch {
      setToast({
        variant: "error",
        message: "Could not confirm that your password was changed.",
      })
    }
  }

  return (
    <>
      <form className="form" onSubmit={handleSubmit}>
        <FormField
          label="Current password"
          id="current-password"
          type="password"
          value={currentPassword}
          onChange={setCurrentPassword}
          required
          autoComplete="current-password"
        />

        <FormField
          label="New password"
          id="new-password"
          type="password"
          value={newPassword}
          onChange={setNewPassword}
          required
          autoComplete="new-password"
        />

        <FormField
          label="Repeat new password"
          id="repeat-password"
          type="password"
          value={repeatPassword}
          onChange={setRepeatPassword}
          required
          autoComplete="new-password"
        />

        {error && <p className="form-error" role="alert">{error}</p>}

        <Button type="submit" variant="primary">Change password</Button>
      </form>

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

export default ChangePasswordForm