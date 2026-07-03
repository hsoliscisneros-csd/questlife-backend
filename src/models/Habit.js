export class Habit {
  constructor(data) {
    Object.assign(this, data)
  }

  toJSON() {
    return {
      id: this.id,
      userId: this.userId,
      title: this.title,
      description: this.description,
      frequency: this.frequency,
      xpReward: this.xpReward,
      coinReward: this.coinReward,
      isActive: this.isActive,
      createdAt: this.createdAt,
      streak: this.streak ?? 0,
    }
  }

  static fromRow(row) {
    return new Habit({
      id: row.id,
      userId: row.user_id,
      title: row.title,
      description: row.description,
      frequency: row.frequency,
      xpReward: row.xp_reward,
      coinReward: row.coin_reward,
      isActive: row.is_active,
      createdAt: row.created_at,
      streak: row.streak != null ? Number(row.streak) : undefined,
    })
  }
}
