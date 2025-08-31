// Controller για Έργα (Projects)
import { ProjectService } from '../../application/services/project.service.js'
import { toProjectDTO } from '../../application/dto/project.dto.js'

export const ProjectController = {
  async list(req, res, next) {
    try {
      const projects = await ProjectService.listForUser(req.user.id)
      res.json(projects.map(toProjectDTO))
    } catch (err) {
      next(err)
    }
  },

  async create(req, res, next) {
    try {
      const created = await ProjectService.createProject(req.user.id, req.validated.body)
      res.status(201).json(toProjectDTO(created))
    } catch (err) {
      next(err)
    }
  },

  async update(req, res, next) {
    try {
      const updated = await ProjectService.updateProject(
        req.user.id,
        req.validated.params.projectId,
        req.validated.body
      )
      res.json(toProjectDTO(updated))
    } catch (err) {
      next(err)
    }
  },

  async remove(req, res, next) {
    try {
      await ProjectService.deleteProject(req.user.id, req.validated.params.projectId)
      res.status(204).send()
    } catch (err) {
      next(err)
    }
  },

  async addMember(req, res, next) {
    try {
      const updated = await ProjectService.addMember(
        req.user.id,
        req.validated.params.projectId,
        req.validated.body.memberId
      )
      res.json(toProjectDTO(updated))
    } catch (err) {
      next(err)
    }
  }
}
