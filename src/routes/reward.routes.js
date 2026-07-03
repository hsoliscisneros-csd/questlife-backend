import { Router } from 'express'
import { authMiddleware } from '../middleware/authMiddleware.js'
import * as rewardController from '../controllers/reward.controller.js'

const router = Router()
router.use(authMiddleware)

router.get('/', rewardController.listRewards)
router.post('/:id/purchase', rewardController.purchaseReward)

export default router
