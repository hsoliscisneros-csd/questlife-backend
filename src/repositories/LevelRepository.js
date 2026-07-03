export class LevelRepository {
  constructor(db) {
    this.db = db
  }

  async getCurrentLevel(totalXp, client = this.db) {
    const { rows } = await client.query(
      `SELECT level, xp_required, title FROM levels
       WHERE xp_required <= $1
       ORDER BY level DESC
       LIMIT 1`,
      [totalXp]
    )
    const current = rows[0] || { level: 1, xp_required: 0, title: 'Novato' }

    const { rows: nextRows } = await client.query(
      `SELECT level, xp_required FROM levels
       WHERE level > $1
       ORDER BY level ASC
       LIMIT 1`,
      [current.level]
    )
    const nextXpRequired = nextRows[0]?.xp_required ?? current.xp_required + 1000
    const progressPercent = Math.min(
      100,
      Math.round(((totalXp - current.xp_required) / (nextXpRequired - current.xp_required)) * 100)
    )

    return {
      level: current.level,
      title: current.title,
      xpRequired: current.xp_required,
      nextXpRequired,
      progressPercent: Number.isFinite(progressPercent) ? progressPercent : 0,
    }
  }
}
