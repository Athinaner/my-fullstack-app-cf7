import React, { useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../state/AuthContext.jsx'

export function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { setToken } = useAuth()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    try {
      const res = await axios.post('/api/auth/register', { name, email, password })
      setToken(res.data.token)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Σφάλμα εγγραφής')
    }
  }

  return (
    <div className="mx-auto max-w-sm">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold tracking-tight">Εγγραφή</h2>
        <p className="text-sm opacity-70">Δημιουργήστε λογαριασμό</p>
      </div>
      <div className="rounded-2xl border border-white/20 bg-surface-light p-6 shadow-depth backdrop-blur-xl dark:bg-surface-dark">
        <form onSubmit={handleSubmit} className="space-y-4">
          <input className="w-full rounded-xl border-gray-300 bg-white/70 dark:bg-gray-900/50" placeholder="Ονοματεπώνυμο" value={name} onChange={(e) => setName(e.target.value)} />
          <input className="w-full rounded-xl border-gray-300 bg-white/70 dark:bg-gray-900/50" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className="w-full rounded-xl border-gray-300 bg-white/70 dark:bg-gray-900/50" placeholder="Κωδικός" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          {error && <div className="text-sm text-red-500">{error}</div>}
          <button type="submit" className="inline-flex items-center rounded-xl bg-primary px-4 py-2 text-white hover:opacity-90">Εγγραφή</button>
        </form>
      </div>
      <div className="mt-4 text-sm opacity-80">
        Έχετε λογαριασμό; <Link to="/login" className="text-primary hover:underline">Σύνδεση</Link>
      </div>
    </div>
  )
}
