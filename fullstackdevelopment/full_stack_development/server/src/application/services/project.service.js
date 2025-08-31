// Υπηρεσία Διαχείρισης Έργων
import { ProjectRepository } from '../../infrastructure/repositories/project.repository.js'

export const ProjectService = {
  async listForUser(userId) {
    return ProjectRepository.findByOwnerOrMember(userId)
  },
  async createProject(userId, { name, description }) {
    return ProjectRepository.create({ name, description, owner: userId, members: [] })
  },
  async updateProject(userId, projectId, data) {
    const project = await ProjectRepository.findById(projectId)
    if (!project) {
      const err = new Error('Το έργο δεν βρέθηκε')
      err.status = 404
      throw err
    }
    if (project.owner.toString() !== userId) {
      const err = new Error('Μόνο ο ιδιοκτήτης μπορεί να ενημερώσει το έργο')
      err.status = 403
      throw err
    }
    return ProjectRepository.update(projectId, data)
  },
  async deleteProject(userId, projectId) {
    const project = await ProjectRepository.findById(projectId)
    if (!project) {
      const err = new Error('Το έργο δεν βρέθηκε')
      err.status = 404
      throw err
    }
    if (project.owner.toString() !== userId) {
      const err = new Error('Μόνο ο ιδιοκτήτης μπορεί να διαγράψει το έργο')
      err.status = 403
      throw err
    }
    await ProjectRepository.delete(projectId)
  },
  async addMember(userId, projectId, memberId) {
    const project = await ProjectRepository.findById(projectId)
    if (!project) {
      const err = new Error('Το έργο δεν βρέθηκε')
      err.status = 404
      throw err
    }
    if (project.owner.toString() !== userId) {
      const err = new Error('Μόνο ο ιδιοκτήτης μπορεί να προσθέσει μέλη')
      err.status = 403
      throw err
    }
    const newMembers = new Set(project.members.map((m) => m.toString()))
    newMembers.add(memberId)
    return ProjectRepository.update(projectId, { members: Array.from(newMembers) })
  }
}
