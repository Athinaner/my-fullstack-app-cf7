// Διαδρομές Εργασιών (Tasks) εντός Έργου
import express from 'express'
import { z } from 'zod'
import { validate } from '../middleware/validate.js'
import { requireAuth } from '../middleware/auth.js'
import { TaskController } from '../controllers/task.controller.js'

export const router = express.Router({ mergeParams: true })

const projectParam = z.object({ params: z.object({ projectId: z.string().length(24) }) })

const createSchema = z.object({
  params: z.object({ projectId: z.string().length(24) }),
  body: z.object({
    title: z.string().min(1),
    description: z.string().optional(),
    status: z.enum(['todo', 'in_progress', 'done']).optional(),
    dueDate: z.coerce.date().optional(),
    assignee: z.string().length(24).nullable().optional()
  })
})

const filterQuery = z.object({
  query: z.object({
    status: z.enum(['todo', 'in_progress', 'done']).optional(),
    q: z.string().optional(),
    from: z.coerce.date().optional(),
    to: z.coerce.date().optional()
  })
})

/**
 * @openapi
 * /api/projects/{projectId}/tasks:
 *   get:
 *     summary: Λίστα εργασιών του έργου
 *     tags: [Tasks]
 */
router.get('/', requireAuth, validate(projectParam.merge(filterQuery)), TaskController.listByProject)

/**
 * @openapi
 * /api/projects/{projectId}/tasks:
 *   post:
 *     summary: Δημιουργία εργασίας
 *     tags: [Tasks]
 */
router.post('/', requireAuth, validate(createSchema), TaskController.createUnderProject)
