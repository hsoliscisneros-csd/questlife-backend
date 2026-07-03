import { Router } from 'express'
import healthRoutes from './health.routes.js'
import authRoutes from './auth.routes.js'
import userRoutes from './user.routes.js'
import taskRoutes from './task.routes.js'
import habitRoutes from './habit.routes.js'
import projectRoutes from './project.routes.js'

const router = Router()

router.use(healthRoutes)
router.use('/auth', authRoutes)
router.use('/users', userRoutes)
router.use('/tasks', taskRoutes)
router.use('/habits', habitRoutes)
router.use('/projects', projectRoutes)

export default router
