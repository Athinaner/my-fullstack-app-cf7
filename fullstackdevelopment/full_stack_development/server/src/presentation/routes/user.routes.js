// Διαδρομές Χρηστών
import express from 'express'
import { requireAuth, requireRole } from '../middleware/auth.js'
import { UserController } from '../controllers/user.controller.js'

export const router = express.Router()

/**
 * @openapi
 * /api/users:
 *   get:
 *     summary: Λίστα όλων των χρηστών (admin)
 *     tags: [Users]
 */
router.get('/', requireAuth, requireRole('admin'), UserController.list)
