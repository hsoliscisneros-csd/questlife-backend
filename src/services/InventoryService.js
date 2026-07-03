export class InventoryService {
  constructor(inventoryRepository) {
    this.inventoryRepository = inventoryRepository
  }

  async list(userId) {
    return this.inventoryRepository.findByUserId(userId)
  }

  async equip(userId, itemId) {
    const item = await this.inventoryRepository.findById(itemId, userId)
    if (!item) throw { status: 404, message: 'Objeto no encontrado' }

    await this.inventoryRepository.unequipAll(userId)
    await this.inventoryRepository.equip(itemId, userId)
    return this.inventoryRepository.findById(itemId, userId)
  }
}
