import { useEffect } from "react"
import { CircleCheck, CircleAlert, Info, X } from "lucide-react"
import "./Toast.css"

// The icon for each variant. The icon and the color both show the difference, so it is not shown by color alone
const icons = {
  success: CircleCheck,
  error: CircleAlert,
  neutral: Info,
}

// How screen readers announce each variant:
// "alert" is read out right away, "status" is read out without interrupting
const roles = {
  success: "status",
  error: "alert",
  neutral: "status",
}

// A short message that shows the result of an action, for example <Toast variant="success" message="Task completed" onClose={...} />
// Like the Modal, the component that uses it decides when it is shown, with useState.
function Toast({ variant, message, onClose }) {
  const Icon = icons[variant]

  // Success and neutral messages disappear by themselves after 4 seconds.
  // Error messages stay until the user closes them, so they are not missed
  useEffect(() => {
    if (variant === "error") return

    const timer = setTimeout(onClose, 4000)

    // If the toast disappears before the 4 seconds, stop the timer
    return () => clearTimeout(timer)
  }, [variant, onClose])

  return (
    // The CSS classes: "toast" + the variant, for example "toast toast-error"
    <div className={"toast toast-" + variant} role={roles[variant]}>
      <Icon className="toast-icon" />
      <p>{message}</p>

      {/* The button only has an icon, so aria-label tells screen readers what it does */}
      <button className="toast-close" onClick={onClose} aria-label="Close message">
        <X />
      </button>
    </div>
  )
}

export default Toast
