import { Project } from '../models/Project.js'

export class ProjectRepository {
  constructor(db) {
    this.db = db
  }

  async findByUserId(userId, client = this.db) {
    const { rows } = await client.query(
      `SELECT * FROM projects WHERE user_id = $1 ORDER BY created_at DESC`,
      [userId]
    )
    return rows.map(Project.fromRow)
  }

  async findById(id, userId, client = this.db) {
    const { rows } = await client.query(
      `SELECT * FROM projects WHERE id = $1 AND user_id = $2`,
      [id, userId]
    )
    return rows[0] ? Project.fromRow(rows[0]) : null
  }

  async create(data, client = this.db) {
    const { rows } = await client.query(
      `INSERT INTO projects (user_id, title, description, status, start_date, end_date)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [
        data.userId,
        data.title,
        data.description ?? null,
        data.status ?? 'active',
        data.startDate ?? null,
        data.endDate ?? null,
      ]
    )
    return Project.fromRow(rows[0])
  }

  async update(id, userId, data, client = this.db) {
    const { rows } = await client.query(
      `UPDATE projects SET
         title = COALESCE($3, title),
         description = COALESCE($4, description),
         status = COALESCE($5, status),
         start_date = COALESCE($6, start_date),
         end_date = COALESCE($7, end_date),
         updated_at = NOW()
       WHERE id = $1 AND user_id = $2 RETURNING *`,
      [id, userId, data.title, data.description, data.status, data.startDate, data.endDate]
    )
    return rows[0] ? Project.fromRow(rows[0]) : null
  }

  async delete(id, userId, client = this.db) {
    const { rowCount } = await client.query(
      `DELETE FROM projects WHERE id = $1 AND user_id = $2`,
      [id, userId]
    )
    return rowCount > 0
  }
}
