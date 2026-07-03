export class XpService {
  constructor(db, userProgressRepository, xpLogRepository, coinLogRepository, activityLogRepository, levelRepository) {
    this.db = db
    this.userProgressRepository = userProgressRepository
    this.xpLogRepository = xpLogRepository
    this.coinLogRepository = coinLogRepository
    this.activityLogRepository = activityLogRepository
    this.levelRepository = levelRepository
  }

  async awardRewards(
    userId,
    { xp, coins, sourceType, sourceId, action, entityType, entityId, metadata },
    client = this.db
  ) {
    const progressBefore = await this.userProgressRepository.findByUserId(userId, client)
    const levelBefore = await this.levelRepository.getCurrentLevel(progressBefore?.totalXp ?? 0, client)

    await this.userProgressRepository.updateGlobalStreak(userId, client)
    const progress = await this.userProgressRepository.addRewards(userId, xp, coins ?? 0, client)

    await this.xpLogRepository.create(userId, xp, sourceType, sourceId, client)
    await this.coinLogRepository.create(userId, coins ?? 0, sourceType, sourceId, client)
    await this.activityLogRepository.create(
      userId,
      action,
      entityType,
      entityId,
      metadata,
      client
    )

    const levelAfter = await this.levelRepository.getCurrentLevel(progress.totalXp, client)

    return {
      xpGained: xp,
      coinsGained: coins ?? 0,
      levelUp: levelAfter.level > levelBefore.level,
      newLevel: levelAfter.level,
      levelTitle: levelAfter.title,
      progress: {
        totalXp: progress.totalXp,
        coins: progress.coins,
        globalStreak: progress.globalStreak,
        level: levelAfter.level,
        levelTitle: levelAfter.title,
        nextXpRequired: levelAfter.nextXpRequired,
        progressPercent: levelAfter.progressPercent,
      },
    }
  }
}
