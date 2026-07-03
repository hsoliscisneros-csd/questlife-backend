import pool from './config/database.js'
import { UserRepository } from './repositories/UserRepository.js'
import { UserProgressRepository } from './repositories/UserProgressRepository.js'
import { UserAvatarRepository } from './repositories/UserAvatarRepository.js'
import { LevelRepository } from './repositories/LevelRepository.js'
import { TaskRepository } from './repositories/TaskRepository.js'
import { HabitRepository } from './repositories/HabitRepository.js'
import { HabitLogRepository } from './repositories/HabitLogRepository.js'
import { ProjectRepository } from './repositories/ProjectRepository.js'
import { XpLogRepository, CoinLogRepository, ActivityLogRepository } from './repositories/LogRepository.js'
import { AuthService } from './services/AuthService.js'
import { UserService } from './services/UserService.js'
import { XpService } from './services/XpService.js'
import { TaskService } from './services/TaskService.js'
import { HabitService } from './services/HabitService.js'
import { ProjectService } from './services/ProjectService.js'

const userRepository = new UserRepository(pool)
const userProgressRepository = new UserProgressRepository(pool)
const userAvatarRepository = new UserAvatarRepository(pool)
const levelRepository = new LevelRepository(pool)
const taskRepository = new TaskRepository(pool)
const habitRepository = new HabitRepository(pool)
const habitLogRepository = new HabitLogRepository(pool)
const projectRepository = new ProjectRepository(pool)
const xpLogRepository = new XpLogRepository(pool)
const coinLogRepository = new CoinLogRepository(pool)
const activityLogRepository = new ActivityLogRepository(pool)

export const authService = new AuthService(
  userRepository,
  userProgressRepository,
  userAvatarRepository
)

export const userService = new UserService(
  userRepository,
  userProgressRepository,
  userAvatarRepository,
  levelRepository
)

export const xpService = new XpService(
  pool,
  userProgressRepository,
  xpLogRepository,
  coinLogRepository,
  activityLogRepository,
  levelRepository
)

export const taskService = new TaskService(pool, taskRepository, xpService)
export const habitService = new HabitService(pool, habitRepository, habitLogRepository, xpService)
export const projectService = new ProjectService(projectRepository)
