import { Router } from 'express'
import { authMiddleware } from '../middleware/authMiddleware.js'
import * as achievementController from '../controllers/achievement.controller.js'

const router = Router()
router.use(authMiddleware)

router.get('/', achievementController.listAchievements)
router.get('/mine', achievementController.listMyAchievements)

export default router
