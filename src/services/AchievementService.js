export class AchievementService {
  constructor(achievementRepository, userAchievementRepository) {
    this.achievementRepository = achievementRepository
    this.userAchievementRepository = userAchievementRepository
  }

  async listAll() {
    return this.achievementRepository.findAll()
  }

  async listMine(userId) {
    return this.userAchievementRepository.findByUserId(userId)
  }
}
