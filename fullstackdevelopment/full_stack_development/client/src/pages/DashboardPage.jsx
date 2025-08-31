import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Bar, Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from 'chart.js'
import { useAuth } from '../state/AuthContext.jsx'

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Tooltip, Legend)

export function DashboardPage() {
  const { user } = useAuth()
  const [summary, setSummary] = useState({ users: 0, projects: 0, tasks: 0 })
  const [recent, setRecent] = useState({ recentProjects: [], recentTasks: [] })

  useEffect(() => {
    async function fetchData() {
      try {
        const [s, r] = await Promise.all([
          axios.get('/api/admin/stats/summary'),
          axios.get('/api/admin/stats/recent')
        ])
        setSummary(s.data)
        setRecent(r.data)
      } catch {
        // Αν δεν είναι admin, απλά μην εμφανίζεις admin στατιστικά
      }
    }
    fetchData()
  }, [])

  const barData = {
    labels: ['Χρήστες', 'Έργα', 'Εργασίες'],
    datasets: [
      {
        label: 'Σύνολα',
        data: [summary.users, summary.projects, summary.tasks],
        backgroundColor: ['#2563eb', '#16a34a', '#f59e0b']
      }
    ]
  }

  const lineData = {
    labels: recent.recentTasks.map((t) => new Date(t.createdAt).toLocaleDateString()),
    datasets: [
      {
        label: 'Πρόσφατες Εργασίες',
        data: recent.recentTasks.map((_, idx) => idx + 1),
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37,99,235,0.2)'
      }
    ]
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Πίνακας Ελέγχου</h2>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="rounded-lg border bg-white p-4 shadow-sm">
          <div className="text-sm text-gray-600">Χρήστες</div>
          <div className="text-2xl font-semibold">{summary.users}</div>
        </div>
        <div className="rounded-lg border bg-white p-4 shadow-sm">
          <div className="text-sm text-gray-600">Έργα</div>
          <div className="text-2xl font-semibold">{summary.projects}</div>
        </div>
        <div className="rounded-lg border bg-white p-4 shadow-sm">
          <div className="text-sm text-gray-600">Εργασίες</div>
          <div className="text-2xl font-semibold">{summary.tasks}</div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-lg border bg-white p-4 shadow-sm">
          <h3 className="font-medium mb-2">Σύνολα</h3>
          <Bar data={barData} options={{ responsive: true, plugins: { legend: { position: 'bottom' } } }} />
        </div>
        <div className="rounded-lg border bg-white p-4 shadow-sm">
          <h3 className="font-medium mb-2">Ροή Πρόσφατων Εργασιών</h3>
          <Line data={lineData} options={{ responsive: true, plugins: { legend: { position: 'bottom' } } }} />
        </div>
      </div>

      {user?.role !== 'admin' && (
        <div className="text-sm text-gray-600">Σημείωση: Προβολή admin στατιστικών μόνο για χρήστες με ρόλο admin.</div>
      )}
    </div>
  )
}
