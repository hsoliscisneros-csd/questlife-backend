export class UserProgress {
  constructor({ userId, totalXp, coins, globalStreak, longestStreak, lastActivityDate }) {
    this.userId = userId
    this.totalXp = totalXp
    this.coins = coins
    this.globalStreak = globalStreak
    this.longestStreak = longestStreak
    this.lastActivityDate = lastActivityDate
  }

  toJSON() {
    return {
      totalXp: this.totalXp,
      coins: this.coins,
      globalStreak: this.globalStreak,
      longestStreak: this.longestStreak,
      lastActivityDate: this.lastActivityDate,
    }
  }

  static fromRow(row) {
    return new UserProgress({
      userId: row.user_id,
      totalXp: row.total_xp,
      coins: row.coins,
      globalStreak: row.global_streak,
      longestStreak: row.longest_streak,
      lastActivityDate: row.last_activity_date,
    })
  }
}
