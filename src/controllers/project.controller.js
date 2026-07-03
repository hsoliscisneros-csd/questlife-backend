import { projectService } from '../container.js'

export async function listProjects(req, res, next) {
  try {
    const projects = await projectService.list(req.user.id)
    res.json(projects)
  } catch (err) {
    next(err)
  }
}

export async function getProject(req, res, next) {
  try {
    const project = await projectService.getById(req.user.id, req.params.id)
    res.json(project)
  } catch (err) {
    next(err)
  }
}

export async function createProject(req, res, next) {
  try {
    const project = await projectService.create(req.user.id, req.body)
    res.status(201).json(project)
  } catch (err) {
    next(err)
  }
}

export async function updateProject(req, res, next) {
  try {
    const project = await projectService.update(req.user.id, req.params.id, req.body)
    res.json(project)
  } catch (err) {
    next(err)
  }
}

export async function deleteProject(req, res, next) {
  try {
    await projectService.delete(req.user.id, req.params.id)
    res.status(204).send()
  } catch (err) {
    next(err)
  }
}
