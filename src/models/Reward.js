export class Reward {
  static fromRow(row) {
    return {
      id: row.id,
      name: row.name,
      description: row.description,
      type: row.type,
      priceCoins: row.price_coins,
      imageKey: row.image_key,
      isAvailable: row.is_available,
    }
  }
}

export class InventoryItem {
  static fromRow(row, reward) {
    return {
      id: row.id,
      rewardId: row.reward_id,
      acquiredAt: row.acquired_at,
      isEquipped: row.is_equipped,
      reward: reward ? Reward.fromRow(reward) : undefined,
      name: reward?.name ?? row.name,
      type: reward?.type ?? row.type,
      imageKey: reward?.image_key ?? row.image_key,
    }
  }
}
