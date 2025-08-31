import React, { useEffect, useState } from 'react'
import axios from 'axios'

export function ProfilePage() {
  const [profile, setProfile] = useState(null)
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [status, setStatus] = useState('')

  useEffect(() => {
    axios.get('/api/profile').then((res) => setProfile(res.data)).catch(() => {})
  }, [])

  async function changePassword(e) {
    e.preventDefault()
    setStatus('')
    try {
      const res = await axios.post('/api/profile/change-password', { currentPassword, newPassword })
      setStatus(res.data.message)
      setCurrentPassword('')
      setNewPassword('')
    } catch (e) {
      setStatus(e.response?.data?.message || 'Σφάλμα')
    }
  }

  return (
    <div className="space-y-6 max-w-xl">
      <h2 className="text-xl font-semibold">Προφίλ</h2>
      {profile && (
        <div className="rounded-lg border bg-white p-4">
          <div className="text-sm text-gray-600">Όνομα</div>
          <div className="font-medium">{profile.name}</div>
          <div className="text-sm text-gray-600 mt-3">Email</div>
          <div className="font-medium">{profile.email}</div>
          <div className="text-sm text-gray-600 mt-3">Ρόλος</div>
          <div className="font-medium">{profile.role}</div>
        </div>
      )}

      <div>
        <h3 className="font-medium mb-2">Αλλαγή Κωδικού</h3>
        <form onSubmit={changePassword} className="grid gap-3">
          <input className="rounded-md border-gray-300" placeholder="Τρέχων κωδικός" type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
          <input className="rounded-md border-gray-300" placeholder="Νέος κωδικός" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
          <button className="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 w-fit">Ενημέρωση</button>
          {status && <div className="text-sm text-gray-700">{status}</div>}
        </form>
      </div>
    </div>
  )
}
