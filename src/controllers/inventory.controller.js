import { inventoryService } from '../container.js'

export async function listInventory(req, res, next) {
  try {
    const items = await inventoryService.list(req.user.id)
    res.json(items)
  } catch (err) {
    next(err)
  }
}

export async function equipItem(req, res, next) {
  try {
    const item = await inventoryService.equip(req.user.id, req.params.id)
    res.json(item)
  } catch (err) {
    next(err)
  }
}
