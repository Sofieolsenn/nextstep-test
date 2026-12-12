import { useState } from "react"
import { useOutletContext } from "react-router"
import Button from "../../atoms/Button/Button"
import FormField from "../../molecules/FormField/FormField"
import Toast from "../../molecules/Toast/Toast"
import "./Form.css"

function EditProfileForm() {
  const { user, setUser } = useOutletContext()

  const [fullname, setFullname] = useState(user.user_fullname)
  const [nickname, setNickname] = useState(user.user_nickname ?? "")
  const [error, setError] = useState("")
  const [toast, setToast] = useState(null)

  async function handleSubmit(event) {
    event.preventDefault()
    setError("")
    setToast(null)

    try {
      const response = await fetch("/api/update-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_fullname: fullname,
          user_nickname: nickname,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setUser(data)
        setToast({ variant: "success", message: "Your profile is updated" })
      } else {
        setError(data.error)
      }
    } catch {
      setToast({
        variant: "error",
        message: "Could not confirm that your profile was saved. Please try again.",
      })
    }
  }

  return (
    <>
      <form className="form" onSubmit={handleSubmit}>
        <FormField
          label="Full name"
          id="fullname"
          value={fullname}
          onChange={setFullname}
          autoComplete="name"
        />

        <FormField
          label="Nickname (optional)"
          id="nickname"
          value={nickname}
          onChange={setNickname}
          autoComplete="nickname"
        />

        {error && <p className="form-error" role="alert">{error}</p>}

        <Button type="submit" variant="primary">Save</Button>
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

export default EditProfileForm