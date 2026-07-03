export class HabitLogRepository {
  constructor(db) {
    this.db = db
  }

  async upsert(habitId, logDate, completed, client = this.db) {
    const { rows } = await client.query(
      `INSERT INTO habit_logs (habit_id, log_date, completed)
       VALUES ($1, $2, $3)
       ON CONFLICT (habit_id, log_date)
       DO UPDATE SET completed = EXCLUDED.completed
       RETURNING *`,
      [habitId, logDate, completed]
    )
    return rows[0]
  }

  async calculateStreak(habitId, client = this.db) {
    const { rows } = await client.query(
      `WITH dates AS (
         SELECT log_date FROM habit_logs
         WHERE habit_id = $1 AND completed = true
         ORDER BY log_date DESC
       ),
       numbered AS (
         SELECT log_date,
           log_date - (ROW_NUMBER() OVER (ORDER BY log_date DESC))::int AS grp
         FROM dates
       )
       SELECT COUNT(*)::int AS streak
       FROM numbered
       WHERE grp = (SELECT grp FROM numbered LIMIT 1)`,
      [habitId]
    )
    return rows[0]?.streak ?? 0
  }

  async wasCompletedToday(habitId, logDate, client = this.db) {
    const { rows } = await client.query(
      `SELECT completed FROM habit_logs WHERE habit_id = $1 AND log_date = $2`,
      [habitId, logDate]
    )
    return rows[0]?.completed === true
  }
}
