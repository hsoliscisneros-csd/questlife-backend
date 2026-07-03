import { taskService } from '../container.js'

export async function listTasks(req, res, next) {
  try {
    const { status } = req.query
    const tasks = await taskService.list(req.user.id, { status })
    res.json(tasks)
  } catch (err) {
    next(err)
  }
}

export async function getTask(req, res, next) {
  try {
    const task = await taskService.getById(req.user.id, req.params.id)
    res.json(task)
  } catch (err) {
    next(err)
  }
}

export async function createTask(req, res, next) {
  try {
    const task = await taskService.create(req.user.id, req.body)
    res.status(201).json(task)
  } catch (err) {
    next(err)
  }
}

export async function updateTask(req, res, next) {
  try {
    const task = await taskService.update(req.user.id, req.params.id, req.body)
    res.json(task)
  } catch (err) {
    next(err)
  }
}

export async function deleteTask(req, res, next) {
  try {
    await taskService.delete(req.user.id, req.params.id)
    res.status(204).send()
  } catch (err) {
    next(err)
  }
}

export async function completeTask(req, res, next) {
  try {
    const result = await taskService.complete(req.user.id, req.params.id)
    res.json(result)
  } catch (err) {
    next(err)
  }
}
