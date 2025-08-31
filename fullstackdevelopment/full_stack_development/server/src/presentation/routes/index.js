// Κεντρικός router που συνδυάζει όλα τα υποσυστήματα
import express from 'express'
import { router as authRouter } from './auth.routes.js'
import { router as projectRouter } from './project.routes.js'
import { router as taskRouter } from './task.routes.js'
import { router as taskStandaloneRouter } from './task.standalone.routes.js'
import { router as userRouter } from './user.routes.js'
import { router as adminRouter } from './admin.routes.js'
import { router as profileRouter } from './profile.routes.js'

export const router = express.Router()

router.use('/auth', authRouter)
router.use('/projects', projectRouter)
router.use('/projects/:projectId/tasks', taskRouter)
router.use('/tasks', taskStandaloneRouter)
router.use('/users', userRouter)
router.use('/admin', adminRouter)
router.use('/profile', profileRouter)
