function Home() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Home Page</h1>
      <p>Welcome to the React Router Demo!</p>
      <p>
        This example demonstrates three types of routes:
      </p>
      <ul>
        <li><strong>Normal Public Routes:</strong> Home, About, Contact - accessible to everyone</li>
        <li><strong>Public-Only Routes:</strong> Login, Register - redirect to dashboard if logged in</li>
        <li><strong>Private Routes:</strong> Dashboard, Profile - require authentication</li>
      </ul>
      <p>
        Try logging in to see how protected routes work, or navigate around as a guest to explore public pages.
      </p>
    </div>
  )
}

export default Home
