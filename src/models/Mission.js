export class MissionTemplate {
  static fromRow(row) {
    return {
      id: row.id,
      type: row.type,
      title: row.title,
      description: row.description,
      targetValue: row.target_value,
      xpReward: row.xp_reward,
      coinReward: row.coin_reward,
      isActive: row.is_active,
    }
  }
}

export class UserMission {
  static fromRow(row, template) {
    return {
      id: row.id,
      missionTemplateId: row.mission_template_id,
      progress: row.progress,
      status: row.status,
      periodStart: row.period_start,
      periodEnd: row.period_end,
      completedAt: row.completed_at,
      template: template ? MissionTemplate.fromRow(template) : undefined,
      title: template?.title ?? row.title,
      targetValue: template?.target_value ?? row.target_value,
      xpReward: template?.xp_reward ?? row.xp_reward,
      coinReward: template?.coin_reward ?? row.coin_reward,
      type: template?.type ?? row.type,
    }
  }
}
