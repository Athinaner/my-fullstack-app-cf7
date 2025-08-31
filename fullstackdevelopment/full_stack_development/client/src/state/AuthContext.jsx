import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import axios from 'axios'

// Context για Authentication
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [user, setUser] = useState(null)

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token)
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
      axios.get('/api/auth/me').then((res) => setUser(res.data.user)).catch(() => {})
    } else {
      localStorage.removeItem('token')
      delete axios.defaults.headers.common['Authorization']
      setUser(null)
    }
  }, [token])

  const value = useMemo(() => ({ token, setToken, user, setUser }), [token, user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth πρέπει να χρησιμοποιηθεί εντός AuthProvider')
  return ctx
}
