export class Achievement {
  static fromRow(row) {
    return {
      id: row.id,
      code: row.code,
      title: row.title,
      description: row.description,
      conditionType: row.condition_type,
      conditionValue: row.condition_value,
      xpReward: row.xp_reward,
      badgeIcon: row.badge_icon,
    }
  }
}
