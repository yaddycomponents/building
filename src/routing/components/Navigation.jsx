import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navigation() {
  const { isAuthenticated, logout, user } = useAuth()

  return (
    <nav style={{
      padding: '20px',
      background: '#f3f4f6',
      borderBottom: '2px solid #e5e7eb',
      marginBottom: '20px'
    }}>
      <div style={{ marginBottom: '10px' }}>
        <strong>React Router Demo</strong>
        {isAuthenticated && <span style={{ marginLeft: '20px' }}>Welcome, {user?.username}!</span>}
      </div>

      <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
        {/* Public routes - always visible */}
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>

        {/* Auth-based routes */}
        {!isAuthenticated ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/profile">Profile</Link>
            <button
              onClick={logout}
              style={{
                background: '#ef4444',
                color: 'white',
                border: 'none',
                padding: '5px 15px',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navigation
