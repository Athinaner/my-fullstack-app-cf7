// Αυτόνομες διαδρομές Εργασιών για ενέργειες βάσει taskId
import express from 'express'
import { z } from 'zod'
import { validate } from '../middleware/validate.js'
import { requireAuth } from '../middleware/auth.js'
import { TaskController } from '../controllers/task.controller.js'

export const router = express.Router()

const updateSchema = z.object({
  params: z.object({ taskId: z.string().length(24) }),
  body: z.object({
    title: z.string().min(1).optional(),
    description: z.string().optional(),
    status: z.enum(['todo', 'in_progress', 'done']).optional(),
    dueDate: z.coerce.date().optional(),
    assignee: z.string().length(24).nullable().optional()
  })
})

/**
 * @openapi
 * /api/tasks/{taskId}:
 *   patch:
 *     summary: Ενημέρωση εργασίας
 *     tags: [Tasks]
 */
router.patch('/:taskId', requireAuth, validate(updateSchema), TaskController.update)

/**
 * @openapi
 * /api/tasks/{taskId}:
 *   delete:
 *     summary: Διαγραφή εργασίας
 *     tags: [Tasks]
 */
router.delete('/:taskId', requireAuth, validate(z.object({ params: z.object({ taskId: z.string().length(24) }) })), TaskController.remove)
