import { Router } from 'express'
import healthRoutes from './health.routes.js'
import authRoutes from './auth.routes.js'
import userRoutes from './user.routes.js'
import taskRoutes from './task.routes.js'
import habitRoutes from './habit.routes.js'
import projectRoutes from './project.routes.js'
import missionRoutes from './mission.routes.js'
import achievementRoutes from './achievement.routes.js'
import rewardRoutes from './reward.routes.js'
import inventoryRoutes from './inventory.routes.js'

const router = Router()

router.use(healthRoutes)
router.use('/auth', authRoutes)
router.use('/users', userRoutes)
router.use('/tasks', taskRoutes)
router.use('/habits', habitRoutes)
router.use('/projects', projectRoutes)
router.use('/missions', missionRoutes)
router.use('/achievements', achievementRoutes)
router.use('/rewards', rewardRoutes)
router.use('/inventory', inventoryRoutes)

export default router
