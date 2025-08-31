// Repository για Έργο (Project)
import { ProjectModel } from '../../domain/models/Project.js'

export const ProjectRepository = {
  async create(data) {
    const project = new ProjectModel(data)
    return project.save()
  },
  async findById(id) {
    return ProjectModel.findById(id)
  },
  async findByOwnerOrMember(userId) {
    return ProjectModel.find({ $or: [{ owner: userId }, { members: userId }] }).sort({ createdAt: -1 })
  },
  async update(id, data) {
    return ProjectModel.findByIdAndUpdate(id, data, { new: true })
  },
  async delete(id) {
    return ProjectModel.findByIdAndDelete(id)
  }
}
