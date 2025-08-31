// Υπηρεσία Διαχείρισης Εργασιών
import { TaskRepository } from '../../infrastructure/repositories/task.repository.js'
import { ProjectRepository } from '../../infrastructure/repositories/project.repository.js'

async function ensureProjectMemberOrOwner(userId, project) {
  if (!project) {
    const err = new Error('Το έργο δεν βρέθηκε')
    err.status = 404
    throw err
  }
  const isOwner = project.owner.toString() === userId
  const isMember = project.members.map((m) => m.toString()).includes(userId)
  if (!isOwner && !isMember) {
    const err = new Error('Δεν έχετε πρόσβαση στο έργο')
    err.status = 403
    throw err
  }
}

export const TaskService = {
  async listForProject(userId, projectId, filters = {}) {
    const project = await ProjectRepository.findById(projectId)
    await ensureProjectMemberOrOwner(userId, project)
    return TaskRepository.findByProject(projectId, filters)
  },
  async createTask(userId, projectId, data) {
    const project = await ProjectRepository.findById(projectId)
    await ensureProjectMemberOrOwner(userId, project)
    return TaskRepository.create({ ...data, project: projectId })
  },
  async updateTask(userId, taskId, data) {
    const existing = await TaskRepository.findById(taskId)
    if (!existing) {
      const err = new Error('Η εργασία δεν βρέθηκε')
      err.status = 404
      throw err
    }
    const project = await ProjectRepository.findById(existing.project)
    await ensureProjectMemberOrOwner(userId, project)
    return TaskRepository.update(taskId, data)
  },
  async deleteTask(userId, taskId) {
    const existing = await TaskRepository.findById(taskId)
    if (!existing) {
      const err = new Error('Η εργασία δεν βρέθηκε')
      err.status = 404
      throw err
    }
    const project = await ProjectRepository.findById(existing.project)
    await ensureProjectMemberOrOwner(userId, project)
    await TaskRepository.delete(taskId)
  }
}
