// Controller για Εργασίες (Tasks)
import { TaskService } from '../../application/services/task.service.js'
import { toTaskDTO } from '../../application/dto/task.dto.js'

export const TaskController = {
  async listByProject(req, res, next) {
    try {
      const tasks = await TaskService.listForProject(
        req.user.id,
        req.validated.params.projectId,
        req.validated.query || {}
      )
      res.json(tasks.map(toTaskDTO))
    } catch (err) {
      next(err)
    }
  },

  async createUnderProject(req, res, next) {
    try {
      const created = await TaskService.createTask(
        req.user.id,
        req.validated.params.projectId,
        req.validated.body
      )
      res.status(201).json(toTaskDTO(created))
    } catch (err) {
      next(err)
    }
  },

  async update(req, res, next) {
    try {
      const updated = await TaskService.updateTask(
        req.user.id,
        req.validated.params.taskId,
        req.validated.body
      )
      res.json(toTaskDTO(updated))
    } catch (err) {
      next(err)
    }
  },

  async remove(req, res, next) {
    try {
      await TaskService.deleteTask(req.user.id, req.validated.params.taskId)
      res.status(204).send()
    } catch (err) {
      next(err)
    }
  }
}
