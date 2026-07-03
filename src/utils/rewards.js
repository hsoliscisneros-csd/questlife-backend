const XP_BY_DIFFICULTY = { 1: 10, 2: 20, 3: 35, 4: 50, 5: 80 }
const COINS_BY_DIFFICULTY = { 1: 2, 2: 4, 3: 6, 4: 10, 5: 15 }

export function defaultXpForDifficulty(difficulty) {
  return XP_BY_DIFFICULTY[difficulty] ?? 10
}

export function defaultCoinsForDifficulty(difficulty) {
  return COINS_BY_DIFFICULTY[difficulty] ?? 2
}
