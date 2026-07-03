export class ProjectService {
  constructor(projectRepository) {
    this.projectRepository = projectRepository
  }

  async list(userId) {
    const projects = await this.projectRepository.findByUserId(userId)
    return projects.map((p) => p.toJSON())
  }

  async getById(userId, id) {
    const project = await this.projectRepository.findById(id, userId)
    if (!project) throw { status: 404, message: 'Proyecto no encontrado' }
    return project.toJSON()
  }

  async create(userId, data) {
    if (!data.title?.trim()) {
      throw { status: 422, message: 'El título es requerido' }
    }
    const project = await this.projectRepository.create({
      ...data,
      userId,
      title: data.title.trim(),
    })
    return project.toJSON()
  }

  async update(userId, id, data) {
    const project = await this.projectRepository.update(id, userId, data)
    if (!project) throw { status: 404, message: 'Proyecto no encontrado' }
    return project.toJSON()
  }

  async delete(userId, id) {
    const deleted = await this.projectRepository.delete(id, userId)
    if (!deleted) throw { status: 404, message: 'Proyecto no encontrado' }
  }
}
