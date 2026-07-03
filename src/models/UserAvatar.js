export class UserAvatar {
  constructor({ userId, head, body, armor, accessory }) {
    this.userId = userId
    this.head = head
    this.body = body
    this.armor = armor
    this.accessory = accessory
  }

  toJSON() {
    return {
      head: this.head,
      body: this.body,
      armor: this.armor,
      accessory: this.accessory,
    }
  }

  static fromRow(row) {
    return new UserAvatar({
      userId: row.user_id,
      head: row.head,
      body: row.body,
      armor: row.armor,
      accessory: row.accessory,
    })
  }
}
