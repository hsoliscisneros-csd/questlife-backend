import { Habit } from '../models/Habit.js'

export class HabitRepository {
  constructor(db) {
    this.db = db
  }

  async findByUserId(userId, client = this.db) {
    const { rows } = await client.query(
      `SELECT h.*,
        (SELECT COUNT(*)::int FROM habit_logs hl
         WHERE hl.habit_id = h.id AND hl.completed = true
         AND hl.log_date >= CURRENT_DATE - INTERVAL '30 days') AS recent_completions
       FROM habits h
       WHERE h.user_id = $1
       ORDER BY h.created_at DESC`,
      [userId]
    )
    return rows.map((row) => {
      const habit = Habit.fromRow(row)
      return habit
    })
  }

  async findById(id, userId, client = this.db) {
    const { rows } = await client.query(
      `SELECT * FROM habits WHERE id = $1 AND user_id = $2`,
      [id, userId]
    )
    return rows[0] ? Habit.fromRow(rows[0]) : null
  }

  async create(data, client = this.db) {
    const { rows } = await client.query(
      `INSERT INTO habits (user_id, title, description, frequency, xp_reward, coin_reward)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [
        data.userId,
        data.title,
        data.description ?? null,
        data.frequency ?? 'daily',
        data.xpReward ?? 15,
        data.coinReward ?? 3,
      ]
    )
    return Habit.fromRow(rows[0])
  }

  async update(id, userId, data, client = this.db) {
    const { rows } = await client.query(
      `UPDATE habits SET
         title = COALESCE($3, title),
         description = COALESCE($4, description),
         frequency = COALESCE($5, frequency),
         xp_reward = COALESCE($6, xp_reward),
         coin_reward = COALESCE($7, coin_reward),
         is_active = COALESCE($8, is_active)
       WHERE id = $1 AND user_id = $2 RETURNING *`,
      [id, userId, data.title, data.description, data.frequency, data.xpReward, data.coinReward, data.isActive]
    )
    return rows[0] ? Habit.fromRow(rows[0]) : null
  }

  async delete(id, userId, client = this.db) {
    const { rowCount } = await client.query(
      `DELETE FROM habits WHERE id = $1 AND user_id = $2`,
      [id, userId]
    )
    return rowCount > 0
  }
}
