import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function PrivateRoute({ children }) {
  const { isAuthenticated } = useAuth()

  return isAuthenticated ? children : <h1>Unauthorized</h1>
}

export default PrivateRoute
