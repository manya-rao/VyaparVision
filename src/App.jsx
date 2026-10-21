
import { BrowserRouter, Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import Auth from './Auth'
import Dashboard from './Dashboard'

function ProtectedDashboard() {
  const navigate = useNavigate()

  let session = null

  try {
    session = JSON.parse(
      localStorage.getItem('vyaparvision_demo_session') || 'null'
    )
  } catch {
    session = null
  }

  function handleLogout() {
    localStorage.removeItem('vyaparvision_demo_session')
    navigate('/login', { replace: true })
  }

  if (!session) {
    return <Navigate to="/login" replace />
  }

  return (
    <>
      <div className="session-bar">
        <span>
          Welcome, {session.name || 'Business Owner'}
        </span>
        <button onClick={handleLogout}>Sign out</button>
      </div>

      <Dashboard />
    </>
  )
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/login" element={<Auth />} />
      <Route path="/signup" element={<Auth />} />
      <Route path="/dashboard" element={<ProtectedDashboard />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
