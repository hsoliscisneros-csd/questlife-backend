export class RewardService {
  constructor(db, rewardRepository, inventoryRepository, userProgressRepository, coinLogRepository, activityLogRepository) {
    this.db = db
    this.rewardRepository = rewardRepository
    this.inventoryRepository = inventoryRepository
    this.userProgressRepository = userProgressRepository
    this.coinLogRepository = coinLogRepository
    this.activityLogRepository = activityLogRepository
  }

  async listAvailable() {
    return this.rewardRepository.findAvailable()
  }

  async purchase(userId, rewardId) {
    const reward = await this.rewardRepository.findById(rewardId)
    if (!reward || !reward.isAvailable) {
      throw { status: 404, message: 'Recompensa no disponible' }
    }

    const client = await this.db.connect()
    try {
      await client.query('BEGIN')

      const progress = await this.userProgressRepository.spendCoins(userId, reward.priceCoins, client)
      if (!progress) {
        throw { status: 400, message: 'Monedas insuficientes' }
      }

      const itemRow = await this.inventoryRepository.create(userId, rewardId, client)
      await this.coinLogRepository.create(userId, -reward.priceCoins, 'shop', rewardId, client)
      await this.activityLogRepository.create(
        userId,
        'reward_purchased',
        'reward',
        rewardId,
        { name: reward.name, price: reward.priceCoins },
        client
      )

      await client.query('COMMIT')

      const item = await this.inventoryRepository.findById(itemRow.id, userId)
      return { coinsSpent: reward.priceCoins, item, coinsRemaining: progress.coins }
    } catch (err) {
      await client.query('ROLLBACK')
      throw err
    } finally {
      client.release()
    }
  }
}
