import { Router } from 'express'
import { authMiddleware } from '../middleware/authMiddleware.js'
import * as taskController from '../controllers/task.controller.js'

const router = Router()
router.use(authMiddleware)

router.get('/', taskController.listTasks)
router.post('/', taskController.createTask)
router.patch('/:id/complete', taskController.completeTask)
router.get('/:id', taskController.getTask)
router.put('/:id', taskController.updateTask)
router.patch('/:id', taskController.updateTask)
router.delete('/:id', taskController.deleteTask)

export default router
