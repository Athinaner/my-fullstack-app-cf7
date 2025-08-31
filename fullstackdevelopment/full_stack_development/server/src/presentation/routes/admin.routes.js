// Διαδρομές Admin για συγκεντρωτικά στατιστικά και διαχείριση
import express from 'express'
import { requireAuth, requireRole } from '../middleware/auth.js'
import { UserModel } from '../../domain/models/User.js'
import { ProjectModel } from '../../domain/models/Project.js'
import { TaskModel } from '../../domain/models/Task.js'
import { Parser as Json2CsvParser } from 'json2csv'
import PDFDocument from 'pdfkit'

export const router = express.Router()

router.use(requireAuth, requireRole('admin'))

// Συνολικοί μετρητές
router.get('/stats/summary', async (req, res, next) => {
  try {
    const [users, projects, tasks] = await Promise.all([
      UserModel.countDocuments(),
      ProjectModel.countDocuments(),
      TaskModel.countDocuments()
    ])
    res.json({ users, projects, tasks })
  } catch (err) {
    next(err)
  }
})

// Πρόσφατη δραστηριότητα
router.get('/stats/recent', async (req, res, next) => {
  try {
    const [recentProjects, recentTasks] = await Promise.all([
      ProjectModel.find().sort({ createdAt: -1 }).limit(5),
      TaskModel.find().sort({ createdAt: -1 }).limit(5)
    ])
    res.json({
      recentProjects: recentProjects.map((p) => ({ id: p._id, name: p.name, createdAt: p.createdAt })),
      recentTasks: recentTasks.map((t) => ({ id: t._id, title: t.title, status: t.status, createdAt: t.createdAt }))
    })
  } catch (err) {
    next(err)
  }
})

// Διαχείριση ρόλων χρήστη
router.patch('/users/:userId/role', async (req, res, next) => {
  try {
    const { userId } = req.params
    const { role } = req.body
    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({ message: 'Μη έγκυρος ρόλος' })
    }
    const updated = await UserModel.findByIdAndUpdate(userId, { role }, { new: true })
    if (!updated) return res.status(404).json({ message: 'Χρήστης δεν βρέθηκε' })
    res.json({ id: updated._id.toString(), email: updated.email, role: updated.role })
  } catch (err) {
    next(err)
  }
})

// Εξαγωγές CSV
router.get('/reports/users.csv', async (req, res, next) => {
  try {
    const users = await UserModel.find().sort({ createdAt: -1 })
    const fields = ['_id', 'name', 'email', 'role', 'createdAt']
    const parser = new Json2CsvParser({ fields })
    const csv = parser.parse(users)
    res.setHeader('Content-Type', 'text/csv')
    res.setHeader('Content-Disposition', 'attachment; filename="users.csv"')
    res.send(csv)
  } catch (err) {
    next(err)
  }
})

router.get('/reports/projects.csv', async (req, res, next) => {
  try {
    const projects = await ProjectModel.find().sort({ createdAt: -1 })
    const fields = ['_id', 'name', 'owner', 'createdAt']
    const parser = new Json2CsvParser({ fields })
    const csv = parser.parse(projects)
    res.setHeader('Content-Type', 'text/csv')
    res.setHeader('Content-Disposition', 'attachment; filename="projects.csv"')
    res.send(csv)
  } catch (err) {
    next(err)
  }
})

router.get('/reports/tasks.csv', async (req, res, next) => {
  try {
    const { status, from, to } = req.query
    const query = {}
    if (status) query.status = status
    if (from || to) {
      query.createdAt = {}
      if (from) query.createdAt.$gte = new Date(from)
      if (to) query.createdAt.$lte = new Date(to)
    }
    const tasks = await TaskModel.find(query).sort({ createdAt: -1 })
    const fields = ['_id', 'title', 'status', 'project', 'assignee', 'createdAt']
    const parser = new Json2CsvParser({ fields })
    const csv = parser.parse(tasks)
    res.setHeader('Content-Type', 'text/csv')
    res.setHeader('Content-Disposition', 'attachment; filename="tasks.csv"')
    res.send(csv)
  } catch (err) {
    next(err)
  }
})

// Αναφορά PDF (σύνοψη)
router.get('/reports/summary.pdf', async (req, res, next) => {
  try {
    const [users, projects, tasks] = await Promise.all([
      UserModel.countDocuments(),
      ProjectModel.countDocuments(),
      TaskModel.countDocuments()
    ])
    const doc = new PDFDocument()
    res.setHeader('Content-Type', 'application/pdf')
    res.setHeader('Content-Disposition', 'attachment; filename="summary.pdf"')
    doc.pipe(res)
    doc.fontSize(18).text('TaskApp - Συνοπτική Αναφορά', { align: 'center' })
    doc.moveDown()
    doc.fontSize(12).text(`Σύνολο χρηστών: ${users}`)
    doc.text(`Σύνολο έργων: ${projects}`)
    doc.text(`Σύνολο εργασιών: ${tasks}`)
    doc.end()
  } catch (err) {
    next(err)
  }
})
