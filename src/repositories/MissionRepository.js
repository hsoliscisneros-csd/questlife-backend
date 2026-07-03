import { MissionTemplate, UserMission } from '../models/Mission.js'
import { getPeriodBounds } from '../utils/periods.js'

export class MissionTemplateRepository {
  constructor(db) {
    this.db = db
  }

  async findAllActive(client = this.db) {
    const { rows } = await client.query(
      `SELECT * FROM mission_templates WHERE is_active = true ORDER BY type, target_value`
    )
    return rows.map(MissionTemplate.fromRow)
  }
}

export class UserMissionRepository {
  constructor(db) {
    this.db = db
  }

  async findActiveByUserId(userId, client = this.db) {
    const { rows } = await client.query(
      `SELECT um.*, mt.title, mt.type, mt.target_value, mt.xp_reward, mt.coin_reward, mt.description
       FROM user_missions um
       JOIN mission_templates mt ON mt.id = um.mission_template_id
       WHERE um.user_id = $1 AND um.status = 'active'
       ORDER BY um.period_end ASC`,
      [userId]
    )
    return rows.map((row) =>
      UserMission.fromRow(row, {
        title: row.title,
        type: row.type,
        target_value: row.target_value,
        xp_reward: row.xp_reward,
        coin_reward: row.coin_reward,
        description: row.description,
      })
    )
  }

  async findByUserPeriod(userId, templateId, periodStart, client = this.db) {
    const { rows } = await client.query(
      `SELECT * FROM user_missions
       WHERE user_id = $1 AND mission_template_id = $2 AND period_start = $3`,
      [userId, templateId, periodStart]
    )
    return rows[0] ?? null
  }

  async create(userId, templateId, periodStart, periodEnd, client = this.db) {
    const { rows } = await client.query(
      `INSERT INTO user_missions (user_id, mission_template_id, period_start, period_end)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [userId, templateId, periodStart, periodEnd]
    )
    return rows[0]
  }

  async incrementProgress(id, userId, client = this.db) {
    const { rows } = await client.query(
      `UPDATE user_missions SET progress = progress + 1
       WHERE id = $1 AND user_id = $2 AND status = 'active'
       RETURNING *`,
      [id, userId]
    )
    return rows[0] ?? null
  }

  async complete(id, userId, client = this.db) {
    const { rows } = await client.query(
      `UPDATE user_missions SET status = 'completed', completed_at = NOW()
       WHERE id = $1 AND user_id = $2 RETURNING *`,
      [id, userId]
    )
    return rows[0] ?? null
  }
}
