import { useState } from "react"
import { useNavigate } from "react-router"
import Modal from "../../molecules/Modal/Modal"

function LogoutButton({ className, children }) {
  const [showLogoutModal, setShowLogoutModal] = useState(false)
  const [logoutError, setLogoutError] = useState("")
  const navigate = useNavigate()

  function openLogoutModal() {
    setLogoutError("")
    setShowLogoutModal(true)
  }

  async function handleLogout() {
    setLogoutError("")

    try {
      const response = await fetch("/api/logout", { method: "POST" })

      if (!response.ok) {
        setLogoutError("Could not log out. Please try again.")
        return
      }

      navigate("/login", { state: { toast: "You have logged out" } })
    } catch {
      setLogoutError("Could not reach the server. Please try again.")
    }
  }

  return (
    <>
      <button type="button" className={className} onClick={openLogoutModal}>
        {children}
      </button>

      {showLogoutModal && (
        <Modal
          title="Log out?"
          description={
            logoutError ||
            "Are you sure you want to log out? You can log in again at any time, and your progress is saved."
          }
          confirmText="Log out"
          cancelText="Cancel"
          onConfirm={handleLogout}
          onCancel={() => setShowLogoutModal(false)}
        />
      )}
    </>
  )
}

export default LogoutButton