import { habitService } from '../container.js'

export async function listHabits(req, res, next) {
  try {
    const habits = await habitService.list(req.user.id)
    res.json(habits)
  } catch (err) {
    next(err)
  }
}

export async function getHabit(req, res, next) {
  try {
    const habit = await habitService.getById(req.user.id, req.params.id)
    res.json(habit)
  } catch (err) {
    next(err)
  }
}

export async function createHabit(req, res, next) {
  try {
    const habit = await habitService.create(req.user.id, req.body)
    res.status(201).json(habit)
  } catch (err) {
    next(err)
  }
}

export async function updateHabit(req, res, next) {
  try {
    const habit = await habitService.update(req.user.id, req.params.id, req.body)
    res.json(habit)
  } catch (err) {
    next(err)
  }
}

export async function deleteHabit(req, res, next) {
  try {
    await habitService.delete(req.user.id, req.params.id)
    res.status(204).send()
  } catch (err) {
    next(err)
  }
}

export async function logHabit(req, res, next) {
  try {
    const result = await habitService.log(req.user.id, req.params.id, req.body)
    res.json(result)
  } catch (err) {
    next(err)
  }
}
