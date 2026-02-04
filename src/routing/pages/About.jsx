function About() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>About This Demo</h1>
      <p>
        This is a comprehensive React Router example demonstrating route protection and authentication patterns.
      </p>

      <h2>Technologies Used</h2>
      <ul>
        <li>React 18</li>
        <li>React Router v6</li>
        <li>Context API for state management</li>
        <li>Mock authentication (no backend required)</li>
      </ul>

      <h2>Route Types Demonstrated</h2>
      <ol>
        <li>
          <strong>Normal Public Routes</strong> - Always accessible, no authentication required
        </li>
        <li>
          <strong>Public-Only Routes</strong> - Accessible only when NOT logged in (redirects authenticated users)
        </li>
        <li>
          <strong>Private/Protected Routes</strong> - Requires authentication (redirects guests to login)
        </li>
      </ol>

      <p>
        This pattern is commonly used in real-world applications to protect sensitive user data and provide appropriate user experiences based on authentication state.
      </p>
    </div>
  )
}

export default About
