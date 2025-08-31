import React from 'react'
import { Link, Navigate, Route, Routes } from 'react-router-dom'
import { LoginPage } from './LoginPage.jsx'
import { RegisterPage } from './RegisterPage.jsx'
import { DashboardPage } from './DashboardPage.jsx'
import { ProjectsPage } from './ProjectsPage.jsx'
import { TasksPage } from './TasksPage.jsx'
import { AdminPage } from './AdminPage.jsx'
import { ProfilePage } from './ProfilePage.jsx'
import { useAuth } from '../state/AuthContext.jsx'
import { useTheme } from '../state/ThemeContext.jsx'

function Protected({ children }) {
  const { token } = useAuth()
  if (!token) return <Navigate to="/login" replace />
  return children
}

export function App() {
  const { user } = useAuth()
  const { theme, setTheme } = useTheme()
  const isDark = theme === 'dark'
  return (
    <div className={`min-h-screen ${isDark ? 'dark bg-gradient-to-b from-gray-950 to-gray-900 text-gray-100' : 'bg-gradient-to-b from-gray-50 to-white text-gray-900'}`}>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-white/60 backdrop-blur-xl dark:bg-gray-900/50">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <Link to="/" className="font-semibold text-lg tracking-tight">TaskApp</Link>
          <nav className="flex items-center gap-6">
            <Link to="/projects" className="text-sm opacity-80 hover:opacity-100 transition">Έργα</Link>
            <Link to="/profile" className="text-sm opacity-80 hover:opacity-100 transition">Προφίλ</Link>
            {user?.role === 'admin' && (
              <Link to="/admin" className="text-sm opacity-80 hover:opacity-100 transition">Admin</Link>
            )}
            <button
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              className="text-xs rounded-full border border-white/20 px-3 py-1 hover:bg-white/30 dark:hover:bg-gray-800/50 transition"
            >
              {isDark ? 'Light' : 'Dark'}
            </button>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-10">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/" element={<Protected><DashboardPage /></Protected>} />
          <Route path="/projects" element={<Protected><ProjectsPage /></Protected>} />
          <Route path="/projects/:projectId/tasks" element={<Protected><TasksPage /></Protected>} />
          <Route path="/admin" element={<Protected><AdminPage /></Protected>} />
          <Route path="/profile" element={<Protected><ProfilePage /></Protected>} />
        </Routes>
      </main>
    </div>
  )
}
