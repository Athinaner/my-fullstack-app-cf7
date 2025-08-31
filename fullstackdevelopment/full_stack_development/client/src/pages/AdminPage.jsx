import React, { useEffect, useState } from 'react'
import axios from 'axios'

export function AdminPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
      setError('')
      setLoading(true)
      try {
        const res = await axios.get('/api/users')
        setUsers(res.data)
      } catch (e) {
        setError('Αποτυχία φόρτωσης χρηστών')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  async function updateRole(userId, role) {
    await axios.patch(`/api/admin/users/${userId}/role`, { role })
    setUsers(users.map((u) => (u.id === userId ? { ...u, role } : u)))
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Διαχείριση (Admin)</h2>

      <div className="flex gap-3">
        <a className="rounded-md bg-gray-800 text-white px-3 py-2" href="/api/admin/reports/users.csv">Λήψη Users CSV</a>
        <a className="rounded-md bg-gray-800 text-white px-3 py-2" href="/api/admin/reports/projects.csv">Λήψη Projects CSV</a>
        <a className="rounded-md bg-gray-800 text-white px-3 py-2" href="/api/admin/reports/tasks.csv">Λήψη Tasks CSV</a>
        <a className="rounded-md bg-blue-600 text-white px-3 py-2" href="/api/admin/reports/summary.pdf">Λήψη Summary PDF</a>
      </div>

      {loading ? (
        <div>Φόρτωση...</div>
      ) : error ? (
        <div className="text-red-600">{error}</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-3 py-2 text-left text-sm font-medium text-gray-700">Email</th>
                <th className="px-3 py-2 text-left text-sm font-medium text-gray-700">Ρόλος</th>
                <th className="px-3 py-2 text-left text-sm font-medium text-gray-700">Ενέργειες</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="px-3 py-2 text-sm">{u.email}</td>
                  <td className="px-3 py-2 text-sm">{u.role}</td>
                  <td className="px-3 py-2 text-sm">
                    <div className="flex gap-2">
                      <button onClick={() => updateRole(u.id, 'user')} className="rounded-md bg-gray-200 px-3 py-1">User</button>
                      <button onClick={() => updateRole(u.id, 'admin')} className="rounded-md bg-blue-600 text-white px-3 py-1">Admin</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
