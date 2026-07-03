import { Router } from 'express'
import { authMiddleware } from '../middleware/authMiddleware.js'
import * as inventoryController from '../controllers/inventory.controller.js'

const router = Router()
router.use(authMiddleware)

router.get('/', inventoryController.listInventory)
router.patch('/:id/equip', inventoryController.equipItem)

export default router
