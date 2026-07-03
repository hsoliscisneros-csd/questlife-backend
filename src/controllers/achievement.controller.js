import { achievementService } from '../container.js'

export async function listAchievements(req, res, next) {
  try {
    const achievements = await achievementService.listAll()
    res.json(achievements)
  } catch (err) {
    next(err)
  }
}

export async function listMyAchievements(req, res, next) {
  try {
    const achievements = await achievementService.listMine(req.user.id)
    res.json(achievements)
  } catch (err) {
    next(err)
  }
}
