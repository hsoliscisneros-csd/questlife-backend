export class HabitService {
  constructor(db, habitRepository, habitLogRepository, xpService, achievementCheckerService) {
    this.db = db
    this.habitRepository = habitRepository
    this.habitLogRepository = habitLogRepository
    this.xpService = xpService
    this.achievementCheckerService = achievementCheckerService
  }

  async list(userId) {
    const habits = await this.habitRepository.findByUserId(userId)
    const withStreak = await Promise.all(
      habits.map(async (habit) => {
        const streak = await this.habitLogRepository.calculateStreak(habit.id)
        habit.streak = streak
        return habit.toJSON()
      })
    )
    return withStreak
  }

  async getById(userId, id) {
    const habit = await this.habitRepository.findById(id, userId)
    if (!habit) throw { status: 404, message: 'Hábito no encontrado' }
    habit.streak = await this.habitLogRepository.calculateStreak(habit.id)
    return habit.toJSON()
  }

  async create(userId, data) {
    if (!data.title?.trim()) {
      throw { status: 422, message: 'El título es requerido' }
    }
    const habit = await this.habitRepository.create({
      ...data,
      userId,
      title: data.title.trim(),
    })
    return { ...habit.toJSON(), streak: 0 }
  }

  async update(userId, id, data) {
    const habit = await this.habitRepository.update(id, userId, data)
    if (!habit) throw { status: 404, message: 'Hábito no encontrado' }
    habit.streak = await this.habitLogRepository.calculateStreak(habit.id)
    return habit.toJSON()
  }

  async delete(userId, id) {
    const deleted = await this.habitRepository.delete(id, userId)
    if (!deleted) throw { status: 404, message: 'Hábito no encontrado' }
  }

  async log(userId, id, { logDate, completed = true } = {}) {
    const habit = await this.habitRepository.findById(id, userId)
    if (!habit) throw { status: 404, message: 'Hábito no encontrado' }
    if (!habit.isActive) {
      throw { status: 400, message: 'El hábito está inactivo' }
    }

    const date = logDate ?? new Date().toISOString().slice(0, 10)
    const wasDone = await this.habitLogRepository.wasCompletedToday(habit.id, date)

    const client = await this.db.connect()
    try {
      await client.query('BEGIN')
      await this.habitLogRepository.upsert(habit.id, date, completed, client)

      let rewards = { xpGained: 0, coinsGained: 0, levelUp: false }
      if (completed && !wasDone) {
        rewards = await this.xpService.awardRewards(
          userId,
          {
            xp: habit.xpReward,
            coins: habit.coinReward,
            sourceType: 'habit',
            sourceId: habit.id,
            action: 'habit_logged',
            entityType: 'habit',
            entityId: habit.id,
            metadata: { title: habit.title, logDate: date },
          },
          client
        )
      }

      const streak = await this.habitLogRepository.calculateStreak(habit.id, client)
      const achievementsUnlocked = await this.achievementCheckerService.checkAndUnlock(userId, client)
      await client.query('COMMIT')

      return {
        logDate: date,
        completed,
        streak,
        ...rewards,
        achievementsUnlocked: achievementsUnlocked.map((a) => ({
          code: a.code,
          title: a.title,
          xpReward: a.xpReward,
        })),
      }
    } catch (err) {
      await client.query('ROLLBACK')
      throw err
    } finally {
      client.release()
    }
  }
}
