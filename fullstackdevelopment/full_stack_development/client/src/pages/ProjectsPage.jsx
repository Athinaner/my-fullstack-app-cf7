import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

export function ProjectsPage() {
  const [projects, setProjects] = useState([])
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  useEffect(() => {
    axios.get('/api/projects').then((res) => setProjects(res.data))
  }, [])

  async function createProject(e) {
    e.preventDefault()
    const res = await axios.post('/api/projects', { name, description })
    setProjects([res.data, ...projects])
    setName('')
    setDescription('')
  }

  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Έργα</h2>
          <p className="text-sm opacity-70">Οργανώστε τις εργασίες σας σε projects</p>
        </div>
      </div>

      <form onSubmit={createProject} className="grid gap-3 max-w-xl">
        <input className="w-full rounded-2xl border-gray-300 bg-white/70 dark:bg-gray-900/50" placeholder="Όνομα έργου" value={name} onChange={(e) => setName(e.target.value)} />
        <input className="w-full rounded-2xl border-gray-300 bg-white/70 dark:bg-gray-900/50" placeholder="Περιγραφή" value={description} onChange={(e) => setDescription(e.target.value)} />
        <button className="inline-flex items-center rounded-xl bg-primary px-4 py-2 text-white hover:opacity-90 w-fit">Δημιουργία</button>
      </form>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p) => (
          <Link key={p.id} to={`/projects/${p.id}/tasks`} className="block rounded-2xl border border-white/20 bg-surface-light p-4 shadow-depth backdrop-blur-xl transition hover:shadow-lg dark:bg-surface-dark">
            <div className="font-medium tracking-tight">{p.name}</div>
            <div className="text-sm opacity-80">{p.description || '—'}</div>
          </Link>
        ))}
      </div>
    </div>
  )
}
