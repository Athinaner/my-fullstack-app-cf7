import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'

export function TasksPage() {
  const { projectId } = useParams()
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [q, setQ] = useState('')

  async function loadTasks(current = {}) {
    const params = {}
    if (current.statusFilter) params.status = current.statusFilter
    if (current.q) params.q = current.q
    const res = await axios.get(`/api/projects/${projectId}/tasks`, { params })
    setTasks(res.data)
  }

  useEffect(() => {
    loadTasks({ statusFilter, q })
  }, [projectId, statusFilter, q])

  async function createTask(e) {
    e.preventDefault()
    const res = await axios.post(`/api/projects/${projectId}/tasks`, { title })
    setTasks([res.data, ...tasks])
    setTitle('')
  }

  async function toggleStatus(task) {
    const next = task.status === 'todo' ? 'in_progress' : task.status === 'in_progress' ? 'done' : 'todo'
    const res = await axios.patch(`/api/tasks/${task.id}`, { status: next })
    setTasks(tasks.map((t) => (t.id === task.id ? res.data : t)))
  }

  async function removeTask(task) {
    await axios.delete(`/api/tasks/${task.id}`)
    setTasks(tasks.filter((t) => t.id !== task.id))
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Εργασίες</h2>
        <p className="text-sm opacity-70">Διαχειριστείτε τις εργασίες του έργου</p>
      </div>

      <div className="grid md:grid-cols-3 gap-3 max-w-3xl">
        <input className="rounded-2xl border-gray-300 bg-white/70 dark:bg-gray-900/50" placeholder="Αναζήτηση τίτλου..." value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="rounded-2xl border-gray-300 bg-white/70 dark:bg-gray-900/50" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">Όλα</option>
          <option value="todo">To Do</option>
          <option value="in_progress">Σε εξέλιξη</option>
          <option value="done">Ολοκληρωμένα</option>
        </select>
      </div>

      <form onSubmit={createTask} className="grid gap-3 max-w-xl">
        <input className="w-full rounded-2xl border-gray-300 bg-white/70 dark:bg-gray-900/50" placeholder="Τίτλος" value={title} onChange={(e) => setTitle(e.target.value)} />
        <button className="inline-flex items-center rounded-xl bg-primary px-4 py-2 text-white hover:opacity-90 w-fit">Δημιουργία</button>
      </form>

      <ul className="space-y-3">
        {tasks.map((t) => (
          <li key={t.id} className="flex items-center justify-between rounded-2xl border border-white/20 bg-surface-light p-4 shadow-subtle backdrop-blur-xl dark:bg-surface-dark">
            <div>
              <div className="font-medium tracking-tight">{t.title}</div>
              <div className="text-xs opacity-70">Κατάσταση: {t.status}</div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => toggleStatus(t)} className="rounded-xl bg-amber-500 px-3 py-1.5 text-white hover:opacity-90">Εναλλαγή</button>
              <button onClick={() => removeTask(t)} className="rounded-xl bg-red-600 px-3 py-1.5 text-white hover:opacity-90">Διαγραφή</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
