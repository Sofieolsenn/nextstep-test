import { useOutletContext } from "react-router"
import EditProfileForm from "../components/organisms/forms/EditProfileForm"
import ChangePasswordForm from "../components/organisms/forms/ChangePasswordForm"
import MfaSetupForm from "../components/organisms/forms/MfaSetupForm"
import LogoutButton from "../components/organisms/LogoutButton/LogoutButton"
import "./ProfilePage.css"

function ProfilePage() {
  // The logged-in user, shared from ProtectedRoute in App.jsx
  const { user } = useOutletContext()

  return (
    <main>
      {/* The text in the browser tab. React 19 moves it into <head> by itself */}
      <title>Profile | NextStep</title>

      {/* The user's information: a gray banner at the top, and the avatar half on top of it */}
      <section className="profile-header">
        <div className="profile-banner" aria-hidden="true"></div>

        {/* The avatar, name, nickname and email under the banner */}
        <div className="profile-header-content">
          {/* Placeholder for the user's avatar. aria-hidden, because it is only decoration for now */}
          <div className="profile-avatar" aria-hidden="true"></div>

          {/* The user's name is the main heading of the page */}
          <h1 className="profile-name">{user.user_fullname}</h1>
          {/* Only shown if the user has a nickname */}
          {user.user_nickname && <p>Nickname: {user.user_nickname}</p>}
          <p>{user.user_email}</p>
        </div>
      </section>

      {/* Two cards side by side on big screens, and under each other on smaller screens */}
      <div className="profile-forms">
        {/* What the user is called. One white card with the heading and a line at the top */}
        <section className="profile-card">
          <h2 className="profile-card-heading">Your profile</h2>

          <div className="profile-card-part">
            <h3 className="profile-card-title">Change name</h3>
            <EditProfileForm />
          </div>
        </section>

        {/* How the user logs in. The two parts are separated by a line */}
        <section className="profile-card">
          <h2 className="profile-card-heading">Security</h2>

          {/* Change password: the current password first, then the new one twice */}
          <div className="profile-card-part">
            <h3 className="profile-card-title">Change password</h3>
            <ChangePasswordForm />
          </div>

          {/* Two-factor authentication: a code from an app at login, on top of the password */}
          <div className="profile-card-part">
            <h3 className="profile-card-title">Two-factor authentication</h3>
            <MfaSetupForm />
          </div>
        </section>
      </div>

      {/* Log out is also in the menu, but the menu hides it on phones, so it is always here too */}
      <div className="profile-logout">
        <LogoutButton className="button button-light">Log out</LogoutButton>
      </div>
    </main>
  )
}

export default ProfilePage
