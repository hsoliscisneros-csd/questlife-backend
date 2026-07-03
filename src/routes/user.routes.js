import { Router } from 'express'
import { authMiddleware } from '../middleware/authMiddleware.js'
import * as userController from '../controllers/user.controller.js'

const router = Router()
router.use(authMiddleware)

router.get('/me', userController.getMe)
router.patch('/me', userController.updateMe)
router.patch('/me/avatar', userController.updateAvatar)

export default router
