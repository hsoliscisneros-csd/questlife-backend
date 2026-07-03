export class TaskService {
  constructor(db, taskRepository, xpService, missionService, achievementCheckerService) {
    this.db = db
    this.taskRepository = taskRepository
    this.xpService = xpService
    this.missionService = missionService
    this.achievementCheckerService = achievementCheckerService
  }

  async list(userId, { status } = {}) {
    const tasks = await this.taskRepository.findByUserId(userId, { status })
    return tasks.map((t) => t.toJSON())
  }

  async getById(userId, id) {
    const task = await this.taskRepository.findById(id, userId)
    if (!task) throw { status: 404, message: 'Tarea no encontrada' }
    return task.toJSON()
  }

  async create(userId, data) {
    if (!data.title?.trim()) {
      throw { status: 422, message: 'El título es requerido' }
    }
    const task = await this.taskRepository.create({ ...data, userId, title: data.title.trim() })
    return task.toJSON()
  }

  async update(userId, id, data) {
    const task = await this.taskRepository.update(id, userId, data)
    if (!task) throw { status: 404, message: 'Tarea no encontrada' }
    return task.toJSON()
  }

  async delete(userId, id) {
    const deleted = await this.taskRepository.delete(id, userId)
    if (!deleted) throw { status: 404, message: 'Tarea no encontrada' }
  }

  async complete(userId, id) {
    const task = await this.taskRepository.findById(id, userId)
    if (!task) throw { status: 404, message: 'Tarea no encontrada' }
    if (task.isCompleted()) {
      throw { status: 400, message: 'La tarea ya está completada' }
    }

    const client = await this.db.connect()
    try {
      await client.query('BEGIN')
      task.complete()
      const saved = await this.taskRepository.save(task, client)
      const rewards = await this.xpService.awardRewards(
        userId,
        {
          xp: task.xpReward,
          coins: task.coinReward,
          sourceType: 'task',
          sourceId: task.id,
          action: 'task_completed',
          entityType: 'task',
          entityId: task.id,
          metadata: { title: task.title },
        },
        client
      )
      const missionsCompleted = await this.missionService.onTaskCompleted(userId, client)
      const achievementsUnlocked = await this.achievementCheckerService.checkAndUnlock(userId, client)
      await client.query('COMMIT')
      return {
        task: saved.toJSON(),
        ...rewards,
        missionsCompleted,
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
