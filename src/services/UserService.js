export class UserService {
  constructor(userRepository, userProgressRepository, userAvatarRepository, levelRepository) {
    this.userRepository = userRepository
    this.userProgressRepository = userProgressRepository
    this.userAvatarRepository = userAvatarRepository
    this.levelRepository = levelRepository
  }

  async getProfile(userId) {
    const user = await this.userRepository.findById(userId)
    if (!user) throw { status: 404, message: 'Usuario no encontrado' }

    const progress = await this.userProgressRepository.findByUserId(userId)
    const avatar = await this.userAvatarRepository.findByUserId(userId)
    const level = await this.levelRepository.getCurrentLevel(progress?.totalXp ?? 0)

    return {
      ...user.toPublicJSON(),
      progress: {
        ...progress.toJSON(),
        level: level.level,
        levelTitle: level.title,
        nextXpRequired: level.nextXpRequired,
        progressPercent: level.progressPercent,
      },
      avatar: avatar.toJSON(),
    }
  }

  async updateProfile(userId, { name }) {
    if (!name?.trim()) {
      throw { status: 422, message: 'El nombre es requerido' }
    }
    const user = await this.userRepository.updateName(userId, name.trim())
    if (!user) throw { status: 404, message: 'Usuario no encontrado' }
    return user.toPublicJSON()
  }

  async updateAvatar(userId, data) {
    const avatar = await this.userAvatarRepository.update(userId, data)
    if (!avatar) throw { status: 404, message: 'Avatar no encontrado' }
    return avatar.toJSON()
  }
}
