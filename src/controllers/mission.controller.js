import { missionService } from '../container.js'

export async function listMissionTemplates(req, res, next) {
  try {
    const templates = await missionService.listTemplates()
    res.json(templates)
  } catch (err) {
    next(err)
  }
}

export async function listActiveMissions(req, res, next) {
  try {
    const missions = await missionService.listActive(req.user.id)
    res.json(missions)
  } catch (err) {
    next(err)
  }
}
