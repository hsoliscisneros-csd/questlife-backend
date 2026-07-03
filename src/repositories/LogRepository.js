export class XpLogRepository {
  constructor(db) {
    this.db = db
  }

  async create(userId, amount, sourceType, sourceId, client = this.db) {
    await client.query(
      `INSERT INTO xp_logs (user_id, amount, source_type, source_id) VALUES ($1, $2, $3, $4)`,
      [userId, amount, sourceType, sourceId]
    )
  }
}

export class CoinLogRepository {
  constructor(db) {
    this.db = db
  }

  async create(userId, amount, sourceType, sourceId, client = this.db) {
    if (amount === 0) return
    await client.query(
      `INSERT INTO coin_logs (user_id, amount, source_type, source_id) VALUES ($1, $2, $3, $4)`,
      [userId, amount, sourceType, sourceId]
    )
  }
}

export class ActivityLogRepository {
  constructor(db) {
    this.db = db
  }

  async create(userId, action, entityType, entityId, metadata, client = this.db) {
    await client.query(
      `INSERT INTO activity_logs (user_id, action, entity_type, entity_id, metadata)
       VALUES ($1, $2, $3, $4, $5)`,
      [userId, action, entityType, entityId, metadata ? JSON.stringify(metadata) : null]
    )
  }
}
