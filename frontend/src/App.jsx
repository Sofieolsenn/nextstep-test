import { useEffect, useState } from "react"
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router"
import LandingPage from "./pages/LandingPage"
import LoginPage from "./pages/LoginPage"
import SignupPage from "./pages/SignupPage"
import DashboardPage from "./pages/DashboardPage"
import RoadmapPage from "./pages/RoadmapPage"
import ResourcesPage from "./pages/ResourcesPage"
import ProfilePage from "./pages/ProfilePage"
import NotFoundPage from "./pages/NotFoundPage"
import SideNav from "./components/organisms/SideNav/SideNav"

function ProtectedRoute() {
  const [status, setStatus] = useState("loading")
  const [user, setUser] = useState(null)

  useEffect(() => {
    fetch("/api/current-user")
      .then((response) => {
        if (response.ok) return response.json()

        setStatus(response.status === 401 ? "logged-out" : "error")
      })
      .then((data) => {
        if (data) {
          setUser(data)
          setStatus("logged-in")
        }
      })
      .catch(() => setStatus("error"))
  }, [])

  if (status === "loading") return <p>Loading...</p>
  if (status === "logged-out") return <Navigate to="/login" replace />
  if (status === "error") {
    return <p role="alert">System error. Please reload the page.</p>
  }

  return (
    <div className="private-layout">
      <SideNav user={user} />
      <div className="private-content">
        <Outlet context={{ user, setUser }} />
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/roadmap" element={<RoadmapPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>

        {/* Every URL that does not match a route above, for example /hello.
            It is outside ProtectedRoute, so it is also shown to users who are not logged in */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
