import { useAuth } from '../context/AuthContext'

function Dashboard() {
  const { user } = useAuth()

  return (
    <div style={{ padding: '20px' }}>
      <h1>Dashboard</h1>
      <p style={{ fontSize: '18px', color: '#10b981', marginBottom: '20px' }}>
        Welcome back, <strong>{user?.username}</strong>!
      </p>

      <div style={{ background: '#f0fdf4', padding: '20px', borderRadius: '8px', border: '2px solid #86efac' }}>
        <h2 style={{ marginTop: 0 }}>Protected Content</h2>
        <p>
          This is a private route. You can only see this page because you're authenticated.
        </p>
        <p>
          If you try to access this URL while logged out, you'll be automatically redirected to the login page.
        </p>
      </div>

      <div style={{ marginTop: '30px' }}>
        <h3>What you can do:</h3>
        <ul>
          <li>View your profile</li>
          <li>Access protected resources</li>
          <li>Manage your account settings</li>
          <li>See personalized content</li>
        </ul>
      </div>

      <div style={{ marginTop: '30px', padding: '15px', background: '#eff6ff', borderRadius: '8px', border: '1px solid #bfdbfe' }}>
        <strong>Try this:</strong> Open a new incognito window and try to access <code>/dashboard</code> directly. You'll be redirected to login!
      </div>
    </div>
  )
}

export default Dashboard
