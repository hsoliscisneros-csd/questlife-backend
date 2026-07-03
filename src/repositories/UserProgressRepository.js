import { UserProgress } from '../models/UserProgress.js'

export class UserProgressRepository {
  constructor(db) {
    this.db = db
  }

  async createForUser(userId, client = this.db) {
    const { rows } = await client.query(
      `INSERT INTO user_progress (user_id) VALUES ($1) RETURNING *`,
      [userId]
    )
    return UserProgress.fromRow(rows[0])
  }

  async findByUserId(userId, client = this.db) {
    const { rows } = await client.query(
      `SELECT * FROM user_progress WHERE user_id = $1`,
      [userId]
    )
    return rows[0] ? UserProgress.fromRow(rows[0]) : null
  }

  async addRewards(userId, xp, coins, client = this.db) {
    const { rows } = await client.query(
      `UPDATE user_progress
       SET total_xp = total_xp + $2,
           coins = coins + $3,
           last_activity_date = CURRENT_DATE,
           updated_at = NOW()
       WHERE user_id = $1
       RETURNING *`,
      [userId, xp, coins]
    )
    return rows[0] ? UserProgress.fromRow(rows[0]) : null
  }

  async updateGlobalStreak(userId, client = this.db) {
    await client.query(
      `UPDATE user_progress SET
         global_streak = CASE
           WHEN last_activity_date = CURRENT_DATE - 1 THEN global_streak + 1
           WHEN last_activity_date = CURRENT_DATE THEN global_streak
           ELSE 1
         END,
         longest_streak = GREATEST(longest_streak, CASE
           WHEN last_activity_date = CURRENT_DATE - 1 THEN global_streak + 1
           WHEN last_activity_date = CURRENT_DATE THEN global_streak
           ELSE 1
         END),
         last_activity_date = CURRENT_DATE,
         updated_at = NOW()
       WHERE user_id = $1`,
      [userId]
    )
  }

  async spendCoins(userId, amount, client = this.db) {
    const { rows } = await client.query(
      `UPDATE user_progress
       SET coins = coins - $2, updated_at = NOW()
       WHERE user_id = $1 AND coins >= $2
       RETURNING *`,
      [userId, amount]
    )
    return rows[0] ? UserProgress.fromRow(rows[0]) : null
  }
}
