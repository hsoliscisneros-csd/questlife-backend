import bcrypt from 'bcryptjs'
import pool from '../config/database.js'
import { signToken } from '../utils/jwt.js'

export class AuthService {
  constructor(userRepository, userProgressRepository, userAvatarRepository) {
    this.db = pool
    this.userRepository = userRepository
    this.userProgressRepository = userProgressRepository
    this.userAvatarRepository = userAvatarRepository
  }

  async register({ email, password, name }) {
    if (!email || !password || !name) {
      throw { status: 422, message: 'Email, contraseña y nombre son requeridos' }
    }
    if (password.length < 8) {
      throw { status: 422, message: 'La contraseña debe tener al menos 8 caracteres' }
    }

    const existing = await this.userRepository.findByEmail(email)
    if (existing) {
      throw { status: 422, message: 'El email ya está registrado' }
    }

    const passwordHash = await bcrypt.hash(password, 10)
    const client = await this.db.connect()

    try {
      await client.query('BEGIN')
      const user = await this.userRepository.create(
        { email, passwordHash, name, roleId: 2 },
        client
      )
      await this.userProgressRepository.createForUser(user.id, client)
      await this.userAvatarRepository.createForUser(user.id, client)
      await client.query('COMMIT')

      const token = signToken({ id: user.id, role: user.roleName })
      return { token, user: user.toPublicJSON() }
    } catch (err) {
      await client.query('ROLLBACK')
      throw err
    } finally {
      client.release()
    }
  }

  async login(email, password) {
    const user = await this.userRepository.findByEmail(email)
    if (!user) {
      throw { status: 401, message: 'Credenciales inválidas' }
    }

    const valid = await bcrypt.compare(password, user.passwordHash)
    if (!valid) {
      throw { status: 401, message: 'Credenciales inválidas' }
    }

    const token = signToken({ id: user.id, role: user.roleName })
    return { token, user: user.toPublicJSON() }
  }
}
