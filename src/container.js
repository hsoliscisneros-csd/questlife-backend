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
import { MissionTemplateRepository, UserMissionRepository } from './repositories/MissionRepository.js'
import { AchievementRepository, UserAchievementRepository } from './repositories/AchievementRepository.js'
import { RewardRepository, InventoryRepository } from './repositories/RewardRepository.js'
import { AuthService } from './services/AuthService.js'
import { UserService } from './services/UserService.js'
import { XpService } from './services/XpService.js'
import { MissionService } from './services/MissionService.js'
import { AchievementService } from './services/AchievementService.js'
import { AchievementCheckerService } from './services/AchievementCheckerService.js'
import { RewardService } from './services/RewardService.js'
import { InventoryService } from './services/InventoryService.js'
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
const missionTemplateRepository = new MissionTemplateRepository(pool)
const userMissionRepository = new UserMissionRepository(pool)
const achievementRepository = new AchievementRepository(pool)
const userAchievementRepository = new UserAchievementRepository(pool)
const rewardRepository = new RewardRepository(pool)
const inventoryRepository = new InventoryRepository(pool)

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

export const missionService = new MissionService(
  pool,
  missionTemplateRepository,
  userMissionRepository,
  xpService
)

export const achievementService = new AchievementService(
  achievementRepository,
  userAchievementRepository
)

export const achievementCheckerService = new AchievementCheckerService(
  achievementRepository,
  userAchievementRepository,
  taskRepository,
  userProgressRepository,
  levelRepository,
  xpService
)

export const rewardService = new RewardService(
  pool,
  rewardRepository,
  inventoryRepository,
  userProgressRepository,
  coinLogRepository,
  activityLogRepository
)

export const inventoryService = new InventoryService(inventoryRepository)

export const taskService = new TaskService(
  pool,
  taskRepository,
  xpService,
  missionService,
  achievementCheckerService
)

export const habitService = new HabitService(
  pool,
  habitRepository,
  habitLogRepository,
  xpService,
  achievementCheckerService
)

export const projectService = new ProjectService(projectRepository)
