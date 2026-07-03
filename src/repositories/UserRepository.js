import { User } from '../models/User.js'

export class UserRepository {
  constructor(db) {
    this.db = db
  }

  async findByEmail(email, client = this.db) {
    const { rows } = await client.query(
      `SELECT u.*, r.name AS role_name
       FROM users u
       JOIN roles r ON r.id = u.role_id
       WHERE u.email = $1`,
      [email]
    )
    return rows[0] ? User.fromRow(rows[0]) : null
  }

  async findById(id, client = this.db) {
    const { rows } = await client.query(
      `SELECT u.*, r.name AS role_name
       FROM users u
       JOIN roles r ON r.id = u.role_id
       WHERE u.id = $1`,
      [id]
    )
    return rows[0] ? User.fromRow(rows[0]) : null
  }

  async create({ email, passwordHash, name, roleId }, client = this.db) {
    const { rows } = await client.query(
      `INSERT INTO users (email, password_hash, name, role_id)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [email, passwordHash, name, roleId]
    )
    const user = await this.findById(rows[0].id, client)
    return user
  }

  async updateName(id, name, client = this.db) {
    const { rows } = await client.query(
      `UPDATE users SET name = $1, updated_at = NOW()
       WHERE id = $2
       RETURNING *`,
      [name, id]
    )
    return rows[0] ? this.findById(rows[0].id, client) : null
  }
}
