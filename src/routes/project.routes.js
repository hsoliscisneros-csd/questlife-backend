import { Router } from 'express'
import { authMiddleware } from '../middleware/authMiddleware.js'
import * as projectController from '../controllers/project.controller.js'

const router = Router()
router.use(authMiddleware)

router.get('/', projectController.listProjects)
router.post('/', projectController.createProject)
router.get('/:id', projectController.getProject)
router.put('/:id', projectController.updateProject)
router.patch('/:id', projectController.updateProject)
router.delete('/:id', projectController.deleteProject)

export default router
