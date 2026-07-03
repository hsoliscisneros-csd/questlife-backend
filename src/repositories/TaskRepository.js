import { Task } from '../models/Task.js'
import { defaultXpForDifficulty, defaultCoinsForDifficulty } from '../utils/rewards.js'

export class TaskRepository {
  constructor(db) {
    this.db = db
  }

  async findByUserId(userId, { status } = {}, client = this.db) {
    const params = [userId]
    let sql = `SELECT * FROM tasks WHERE user_id = $1`
    if (status) {
      params.push(status)
      sql += ` AND status = $${params.length}`
    }
    sql += ` ORDER BY created_at DESC`
    const { rows } = await client.query(sql, params)
    return rows.map(Task.fromRow)
  }

  async findById(id, userId, client = this.db) {
    const { rows } = await client.query(
      `SELECT * FROM tasks WHERE id = $1 AND user_id = $2`,
      [id, userId]
    )
    return rows[0] ? Task.fromRow(rows[0]) : null
  }

  async create(data, client = this.db) {
    const difficulty = data.difficulty ?? 1
    const xpReward = data.xpReward ?? defaultXpForDifficulty(difficulty)
    const coinReward = data.coinReward ?? defaultCoinsForDifficulty(difficulty)
    const { rows } = await client.query(
      `INSERT INTO tasks (user_id, project_id, category_id, title, description, difficulty, xp_reward, coin_reward, due_date)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`,
      [
        data.userId,
        data.projectId ?? null,
        data.categoryId ?? null,
        data.title,
        data.description ?? null,
        difficulty,
        xpReward,
        coinReward,
        data.dueDate ?? null,
      ]
    )
    return Task.fromRow(rows[0])
  }

  async update(id, userId, data, client = this.db) {
    const { rows } = await client.query(
      `UPDATE tasks SET
         title = COALESCE($3, title),
         description = COALESCE($4, description),
         difficulty = COALESCE($5, difficulty),
         project_id = COALESCE($6, project_id),
         category_id = COALESCE($7, category_id),
         due_date = COALESCE($8, due_date),
         status = COALESCE($9, status),
         updated_at = NOW()
       WHERE id = $1 AND user_id = $2 RETURNING *`,
      [
        id,
        userId,
        data.title,
        data.description,
        data.difficulty,
        data.projectId,
        data.categoryId,
        data.dueDate,
        data.status,
      ]
    )
    return rows[0] ? Task.fromRow(rows[0]) : null
  }

  async save(task, client = this.db) {
    const { rows } = await client.query(
      `UPDATE tasks SET status = $1, completed_at = $2, updated_at = NOW()
       WHERE id = $3 AND user_id = $4 RETURNING *`,
      [task.status, task.completedAt, task.id, task.userId]
    )
    return rows[0] ? Task.fromRow(rows[0]) : null
  }

  async delete(id, userId, client = this.db) {
    const { rowCount } = await client.query(
      `DELETE FROM tasks WHERE id = $1 AND user_id = $2`,
      [id, userId]
    )
    return rowCount > 0
  }

  async countCompletedByUserId(userId, client = this.db) {
    const { rows } = await client.query(
      `SELECT COUNT(*)::int AS count FROM tasks WHERE user_id = $1 AND status = 'completed'`,
      [userId]
    )
    return rows[0]?.count ?? 0
  }
}
