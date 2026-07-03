import { Reward, InventoryItem } from '../models/Reward.js'

export class RewardRepository {
  constructor(db) {
    this.db = db
  }

  async findAvailable(client = this.db) {
    const { rows } = await client.query(
      `SELECT * FROM rewards WHERE is_available = true ORDER BY price_coins`
    )
    return rows.map(Reward.fromRow)
  }

  async findById(id, client = this.db) {
    const { rows } = await client.query(`SELECT * FROM rewards WHERE id = $1`, [id])
    return rows[0] ? Reward.fromRow(rows[0]) : null
  }
}

export class InventoryRepository {
  constructor(db) {
    this.db = db
  }

  async findByUserId(userId, client = this.db) {
    const { rows } = await client.query(
      `SELECT i.*, r.name, r.type, r.image_key, r.description, r.price_coins
       FROM inventory_items i
       JOIN rewards r ON r.id = i.reward_id
       WHERE i.user_id = $1
       ORDER BY i.acquired_at DESC`,
      [userId]
    )
    return rows.map((row) =>
      InventoryItem.fromRow(row, {
        name: row.name,
        type: row.type,
        image_key: row.image_key,
        description: row.description,
        price_coins: row.price_coins,
      })
    )
  }

  async findById(id, userId, client = this.db) {
    const { rows } = await client.query(
      `SELECT i.*, r.name, r.type, r.image_key
       FROM inventory_items i
       JOIN rewards r ON r.id = i.reward_id
       WHERE i.id = $1 AND i.user_id = $2`,
      [id, userId]
    )
    return rows[0]
      ? InventoryItem.fromRow(rows[0], { name: rows[0].name, type: rows[0].type, image_key: rows[0].image_key })
      : null
  }

  async create(userId, rewardId, client = this.db) {
    const { rows } = await client.query(
      `INSERT INTO inventory_items (user_id, reward_id) VALUES ($1, $2) RETURNING *`,
      [userId, rewardId]
    )
    return rows[0]
  }

  async unequipAll(userId, client = this.db) {
    await client.query(
      `UPDATE inventory_items SET is_equipped = false WHERE user_id = $1`,
      [userId]
    )
  }

  async equip(id, userId, client = this.db) {
    const { rows } = await client.query(
      `UPDATE inventory_items SET is_equipped = true
       WHERE id = $1 AND user_id = $2 RETURNING *`,
      [id, userId]
    )
    return rows[0] ?? null
  }
}
