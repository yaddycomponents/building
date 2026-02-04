import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  // Mock login function
  const login = (username, password) => {
    // Simple mock validation
    if (username && password) {
      setUser({ username })
      setIsAuthenticated(true)
      return true
    }
    return false
  }

  // Mock logout function
  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
  }

  // Mock register function
  const register = (username, email, password) => {
    if (username && email && password) {
      setUser({ username, email })
      setIsAuthenticated(true)
      return true
    }
    return false
  }

  const value = {
    user,
    isAuthenticated,
    login,
    logout,
    register
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
