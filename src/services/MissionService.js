import { getPeriodBounds } from '../utils/periods.js'

export class MissionService {
  constructor(
    db,
    missionTemplateRepository,
    userMissionRepository,
    xpService
  ) {
    this.db = db
    this.missionTemplateRepository = missionTemplateRepository
    this.userMissionRepository = userMissionRepository
    this.xpService = xpService
  }

  async listTemplates() {
    return this.missionTemplateRepository.findAllActive()
  }

  async listActive(userId) {
    await this.ensureMissionsForUser(userId)
    return this.userMissionRepository.findActiveByUserId(userId)
  }

  async ensureMissionsForUser(userId, client = this.db) {
    const templates = await this.missionTemplateRepository.findAllActive(client)
    for (const template of templates) {
      const { start, end } = getPeriodBounds(template.type)
      const existing = await this.userMissionRepository.findByUserPeriod(
        userId,
        template.id,
        start,
        client
      )
      if (!existing) {
        await this.userMissionRepository.create(userId, template.id, start, end, client)
      }
    }
  }

  async onTaskCompleted(userId, client) {
    await this.ensureMissionsForUser(userId, client)
    const missions = await this.userMissionRepository.findActiveByUserId(userId, client)
    const completed = []

    for (const mission of missions) {
      const updated = await this.userMissionRepository.incrementProgress(mission.id, userId, client)
      if (!updated) continue

      const target = mission.targetValue ?? mission.template?.targetValue
      if (updated.progress >= target) {
        await this.userMissionRepository.complete(mission.id, userId, client)
        const xp = mission.xpReward ?? 0
        const coins = mission.coinReward ?? 0
        await this.xpService.awardRewards(
          userId,
          {
            xp,
            coins,
            sourceType: 'mission',
            sourceId: mission.id,
            action: 'mission_completed',
            entityType: 'mission',
            entityId: mission.id,
            metadata: { title: mission.title },
          },
          client
        )
        completed.push(mission.title)
      }
    }

    return completed
  }
}
