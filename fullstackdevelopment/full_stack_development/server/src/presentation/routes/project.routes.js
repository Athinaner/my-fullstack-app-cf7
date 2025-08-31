// Διαδρομές Έργων (Projects)
import express from 'express'
import { z } from 'zod'
import { validate } from '../middleware/validate.js'
import { requireAuth } from '../middleware/auth.js'
import { ProjectController } from '../controllers/project.controller.js'

export const router = express.Router()

const createSchema = z.object({
  body: z.object({ name: z.string().min(1), description: z.string().optional() })
})

const updateSchema = z.object({
  params: z.object({ projectId: z.string().length(24) }),
  body: z.object({ name: z.string().min(1).optional(), description: z.string().optional() })
})

const memberSchema = z.object({
  params: z.object({ projectId: z.string().length(24) }),
  body: z.object({ memberId: z.string().length(24) })
})

/**
 * @openapi
 * /api/projects:
 *   get:
 *     summary: Λίστα έργων του χρήστη
 *     tags: [Projects]
 */
router.get('/', requireAuth, ProjectController.list)

/**
 * @openapi
 * /api/projects:
 *   post:
 *     summary: Δημιουργία έργου
 *     tags: [Projects]
 */
router.post('/', requireAuth, validate(createSchema), ProjectController.create)

/**
 * @openapi
 * /api/projects/{projectId}:
 *   patch:
 *     summary: Ενημέρωση έργου (μόνο ιδιοκτήτης)
 *     tags: [Projects]
 */
router.patch('/:projectId', requireAuth, validate(updateSchema), ProjectController.update)

/**
 * @openapi
 * /api/projects/{projectId}:
 *   delete:
 *     summary: Διαγραφή έργου (μόνο ιδιοκτήτης)
 *     tags: [Projects]
 */
router.delete('/:projectId', requireAuth, validate(z.object({ params: z.object({ projectId: z.string().length(24) }) })), ProjectController.remove)

/**
 * @openapi
 * /api/projects/{projectId}/members:
 *   post:
 *     summary: Προσθήκη μέλους (μόνο ιδιοκτήτης)
 *     tags: [Projects]
 */
router.post('/:projectId/members', requireAuth, validate(memberSchema), ProjectController.addMember)
