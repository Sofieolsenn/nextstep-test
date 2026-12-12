import { useState } from "react"
import { useNavigate } from "react-router"
import Button from "../../atoms/Button/Button"
import FormField from "../../molecules/FormField/FormField"
import Toast from "../../molecules/Toast/Toast"
import "./Form.css"

function SignupForm() {
  const [fullname, setFullname] = useState("")
  const [nickname, setNickname] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [repeatPassword, setRepeatPassword] = useState("")
  const [error, setError] = useState("")
  const [signupToast, setSignupToast] = useState("")

  const navigate = useNavigate()

  async function handleSubmit(event) {
    event.preventDefault()
    setError("")
    setSignupToast("")

    if (password !== repeatPassword) {
      setError("The passwords are not the same")
      return
    }

    try {
      const response = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_fullname: fullname,
          user_nickname: nickname,
          user_email: email,
          user_password: password,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        navigate("/login")
      } else {
        setError(data.error)
      }
    } catch {
      setSignupToast("Could not confirm that your account was created. Please try again.")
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
          autoComplete="new-password"
        />

        <FormField
          label="Repeat password"
          id="repeat-password"
          type="password"
          value={repeatPassword}
          onChange={setRepeatPassword}
          autoComplete="new-password"
        />

        {error && <p className="form-error" role="alert">{error}</p>}

        <Button type="submit">Create an account</Button>
      </form>

      {signupToast && (
        <Toast
          variant="error"
          message={signupToast}
          onClose={() => setSignupToast("")}
        />
      )}
    </>
  )
}

export default SignupForm