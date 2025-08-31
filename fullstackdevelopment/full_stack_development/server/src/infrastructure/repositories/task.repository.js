// Repository για Εργασία (Task)
import { TaskModel } from '../../domain/models/Task.js'

export const TaskRepository = {
  async create(data) {
    const task = new TaskModel(data)
    return task.save()
  },
  async findById(id) {
    return TaskModel.findById(id)
  },
  async findByProject(projectId, { status, q, from, to } = {}) {
    const query = { project: projectId }
    if (status) query.status = status
    if (q) query.title = { $regex: q, $options: 'i' }
    if (from || to) {
      query.createdAt = {}
      if (from) query.createdAt.$gte = from
      if (to) query.createdAt.$lte = to
    }
    return TaskModel.find(query).sort({ createdAt: -1 })
  },
  async update(id, data) {
    return TaskModel.findByIdAndUpdate(id, data, { new: true })
  },
  async delete(id) {
    return TaskModel.findByIdAndDelete(id)
  }
}
