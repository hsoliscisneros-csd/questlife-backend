import { rewardService } from '../container.js'

export async function listRewards(req, res, next) {
  try {
    const rewards = await rewardService.listAvailable()
    res.json(rewards)
  } catch (err) {
    next(err)
  }
}

export async function purchaseReward(req, res, next) {
  try {
    const result = await rewardService.purchase(req.user.id, req.params.id)
    res.json(result)
  } catch (err) {
    next(err)
  }
}
