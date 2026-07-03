import { UserAvatar } from '../models/UserAvatar.js'

export class UserAvatarRepository {
  constructor(db) {
    this.db = db
  }

  async createForUser(userId, client = this.db) {
    const { rows } = await client.query(
      `INSERT INTO user_avatars (user_id) VALUES ($1) RETURNING *`,
      [userId]
    )
    return UserAvatar.fromRow(rows[0])
  }

  async findByUserId(userId, client = this.db) {
    const { rows } = await client.query(
      `SELECT * FROM user_avatars WHERE user_id = $1`,
      [userId]
    )
    return rows[0] ? UserAvatar.fromRow(rows[0]) : null
  }

  async update(userId, { head, body, armor, accessory }, client = this.db) {
    const { rows } = await client.query(
      `UPDATE user_avatars
       SET head = COALESCE($2, head),
           body = COALESCE($3, body),
           armor = COALESCE($4, armor),
           accessory = COALESCE($5, accessory),
           updated_at = NOW()
       WHERE user_id = $1
       RETURNING *`,
      [userId, head, body, armor, accessory]
    )
    return rows[0] ? UserAvatar.fromRow(rows[0]) : null
  }
}
