export class Task {
  constructor(data) {
    Object.assign(this, data)
  }

  isCompleted() {
    return this.status === 'completed'
  }

  complete() {
    this.status = 'completed'
    this.completedAt = new Date()
  }

  toJSON() {
    return {
      id: this.id,
      userId: this.userId,
      projectId: this.projectId,
      categoryId: this.categoryId,
      title: this.title,
      description: this.description,
      difficulty: this.difficulty,
      xpReward: this.xpReward,
      coinReward: this.coinReward,
      status: this.status,
      dueDate: this.dueDate,
      completedAt: this.completedAt,
      createdAt: this.createdAt,
    }
  }

  static fromRow(row) {
    return new Task({
      id: row.id,
      userId: row.user_id,
      projectId: row.project_id,
      categoryId: row.category_id,
      title: row.title,
      description: row.description,
      difficulty: row.difficulty,
      xpReward: row.xp_reward,
      coinReward: row.coin_reward,
      status: row.status,
      dueDate: row.due_date,
      completedAt: row.completed_at,
      createdAt: row.created_at,
    })
  }
}
