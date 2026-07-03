import { Router } from 'express'
import { authMiddleware } from '../middleware/authMiddleware.js'
import * as missionController from '../controllers/mission.controller.js'

const router = Router()
router.use(authMiddleware)

router.get('/', missionController.listMissionTemplates)
router.get('/active', missionController.listActiveMissions)

export default router
