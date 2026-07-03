import { Router } from 'express'
import { authMiddleware } from '../middleware/authMiddleware.js'
import * as authController from '../controllers/auth.controller.js'

const router = Router()

router.post('/register', authController.register)
router.post('/login', authController.login)
router.get('/profile', authMiddleware, authController.getProfile)

export default router
