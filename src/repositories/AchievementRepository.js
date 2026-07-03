import { Achievement } from '../models/Achievement.js'

export class AchievementRepository {
  constructor(db) {
    this.db = db
  }

  async findAll(client = this.db) {
    const { rows } = await client.query(`SELECT * FROM achievements ORDER BY condition_value`)
    return rows.map(Achievement.fromRow)
  }

  async findById(id, client = this.db) {
    const { rows } = await client.query(`SELECT * FROM achievements WHERE id = $1`, [id])
    return rows[0] ? Achievement.fromRow(rows[0]) : null
  }
}

export class UserAchievementRepository {
  constructor(db) {
    this.db = db
  }

  async findByUserId(userId, client = this.db) {
    const { rows } = await client.query(
      `SELECT ua.unlocked_at, a.*
       FROM user_achievements ua
       JOIN achievements a ON a.id = ua.achievement_id
       WHERE ua.user_id = $1
       ORDER BY ua.unlocked_at DESC`,
      [userId]
    )
    return rows.map((row) => ({
      achievement: Achievement.fromRow(row),
      unlockedAt: row.unlocked_at,
    }))
  }

  async hasAchievement(userId, achievementId, client = this.db) {
    const { rows } = await client.query(
      `SELECT 1 FROM user_achievements WHERE user_id = $1 AND achievement_id = $2`,
      [userId, achievementId]
    )
    return rows.length > 0
  }

  async unlock(userId, achievementId, client = this.db) {
    const { rows } = await client.query(
      `INSERT INTO user_achievements (user_id, achievement_id)
       VALUES ($1, $2) ON CONFLICT DO NOTHING RETURNING *`,
      [userId, achievementId]
    )
    return rows[0] ?? null
  }
}
