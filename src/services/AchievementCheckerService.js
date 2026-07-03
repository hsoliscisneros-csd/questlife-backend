export class AchievementCheckerService {
  constructor(
    achievementRepository,
    userAchievementRepository,
    taskRepository,
    userProgressRepository,
    levelRepository,
    xpService
  ) {
    this.achievementRepository = achievementRepository
    this.userAchievementRepository = userAchievementRepository
    this.taskRepository = taskRepository
    this.userProgressRepository = userProgressRepository
    this.levelRepository = levelRepository
    this.xpService = xpService
  }

  async checkAndUnlock(userId, client) {
    const achievements = await this.achievementRepository.findAll(client)
    const progress = await this.userProgressRepository.findByUserId(userId, client)
    const tasksCount = await this.taskRepository.countCompletedByUserId(userId, client)
    const levelInfo = await this.levelRepository.getCurrentLevel(progress?.totalXp ?? 0, client)

    const unlocked = []

    for (const achievement of achievements) {
      const has = await this.userAchievementRepository.hasAchievement(userId, achievement.id, client)
      if (has) continue

      let met = false
      switch (achievement.conditionType) {
        case 'tasks_count':
          met = tasksCount >= achievement.conditionValue
          break
        case 'streak_days':
          met = (progress?.globalStreak ?? 0) >= achievement.conditionValue
          break
        case 'level_reached':
          met = levelInfo.level >= achievement.conditionValue
          break
        default:
          break
      }

      if (!met) continue

      const row = await this.userAchievementRepository.unlock(userId, achievement.id, client)
      if (!row) continue

      if (achievement.xpReward > 0) {
        await this.xpService.awardRewards(
          userId,
          {
            xp: achievement.xpReward,
            coins: 0,
            sourceType: 'achievement',
            sourceId: achievement.id,
            action: 'achievement_unlocked',
            entityType: 'achievement',
            entityId: achievement.id,
            metadata: { code: achievement.code, title: achievement.title },
          },
          client
        )
      }

      unlocked.push(achievement)
    }

    return unlocked
  }
}
