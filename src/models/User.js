export class User {
  constructor({ id, email, name, roleId, roleName, isActive, passwordHash, createdAt }) {
    this.id = id
    this.email = email
    this.name = name
    this.roleId = roleId
    this.roleName = roleName
    this.isActive = isActive
    this.passwordHash = passwordHash
    this.createdAt = createdAt
  }

  toPublicJSON() {
    return {
      id: this.id,
      email: this.email,
      name: this.name,
      role: this.roleName,
    }
  }

  static fromRow(row) {
    return new User({
      id: row.id,
      email: row.email,
      name: row.name,
      roleId: row.role_id,
      roleName: row.role_name,
      isActive: row.is_active,
      passwordHash: row.password_hash,
      createdAt: row.created_at,
    })
  }
}
