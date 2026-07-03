import { userService } from '../container.js'

export async function getMe(req, res, next) {
  try {
    const profile = await userService.getProfile(req.user.id)
    res.json(profile)
  } catch (err) {
    next(err)
  }
}

export async function updateMe(req, res, next) {
  try {
    const user = await userService.updateProfile(req.user.id, req.body)
    res.json(user)
  } catch (err) {
    next(err)
  }
}

export async function updateAvatar(req, res, next) {
  try {
    const avatar = await userService.updateAvatar(req.user.id, req.body)
    res.json(avatar)
  } catch (err) {
    next(err)
  }
}
