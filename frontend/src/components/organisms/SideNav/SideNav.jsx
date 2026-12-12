import { NavLink } from "react-router"
import { LayoutDashboard, Route, User, BookOpen, LogOut, Lock } from "lucide-react"
import LogoutButton from "../LogoutButton/LogoutButton"
import "./SideNav.css"

// user is the logged-in user, shared from ProtectedRoute in App.jsx. Its name is shown at the bottom
function SideNav({ user }) {
  return (
    <nav className="side-nav">
      {/* The name of the app. The box is a placeholder until there is a real logo */}
      <div className="side-nav-logo">
        <div className="side-nav-logo-box"></div>
        <span>NextStep</span>
      </div>

      {/* NavLink changes the URL, and App.jsx shows the page that matches it.
          NavLink also gives the link the class "active" when we are on that page */}
      <div className="side-nav-links">
        <NavLink to="/dashboard" className="side-nav-link">
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>
        <NavLink to="/roadmap" className="side-nav-link">
          <Route size={20} />
          Roadmap
        </NavLink>
        <NavLink to="/resources" className="side-nav-link">
          <BookOpen size={20} />
          Resources
        </NavLink>
         <NavLink to="/profile" className="side-nav-link">
          <User size={20} />
          Profile
        </NavLink>

        {/* A button, not a NavLink, because it does something instead of showing a page.
            LogoutButton asks in a pop-up before the user is logged out */}
        <LogoutButton className="side-nav-link side-nav-logout">
          <LogOut size={20} />
          Log out
        </LogoutButton>
      </div>

      {/* The bottom of the menu: who is logged in */}
      <div className="side-nav-bottom">
        <p className="side-nav-private small-text">
          <Lock size={16} />
          Only you can see this
        </p>

        {user && (
          <div>
            <p className="side-nav-name">{user.user_fullname}</p>
            <p className="small-text">Personal workspace</p>
          </div>
        )}
      </div>
    </nav>
  )
}

export default SideNav
