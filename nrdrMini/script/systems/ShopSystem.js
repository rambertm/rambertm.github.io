import { Units, Grades, ShopItems, ShopItemTypes } from "../data/GameData.js";
import Inventory from "./Inventory.js";
import { GetResourceCount, RemoveResource } from "./ResourceSystem.js";

// 게임 내 구매한 인피니티 재료
const purchasedInfinityMaterials = new Set();

// 상품 ID 유효성 검사
function ValidateItemId(itemId) {
  if (typeof itemId !== "string" || !Object.hasOwn(ShopItems, itemId)) {
    throw new Error(`[ShopSystem] Invalid shop item ID: ${itemId}`);
  }

  if (!Object.hasOwn(Units, itemId) || Units[itemId].grade !== Grades.ETC) {
    throw new Error(`[ShopSystem] Shop item must be an ETC item: ${itemId}`);
  }
}

// 인피니티 재료 구매 여부 확인
function HasAlreadyPurchased(itemId, settings) {
  return (settings.type === ShopItemTypes.INFINITY_MATERIAL && purchasedInfinityMaterials.has(itemId));
}

// 필요한 자원 확인
function GetMissingResources(cost) {
  const missing = [];

  for (const [resourceId, required] of Object.entries(cost)) {
    const owned = GetResourceCount(resourceId);

    if (owned < required) {
      missing.push({
        resourceId,
        required,
        owned,
        shortage: required - owned
      });
    }
  }

  return missing;
}

// 자원 소비
function ConsumeResources(cost) {
  for (const [resourceId, amount] of Object.entries(cost)) {
    RemoveResource(resourceId, amount);
  }
}

// 확률 판정
function RollSuccess(successChance) {
  return Math.random() < successChance;
}

// 상품 구매
export function PurchaseItem(itemId) {
  ValidateItemId(itemId);

  const settings = ShopItems[itemId];

  // 1. 구매 제한 확인
  if (HasAlreadyPurchased(itemId, settings)) {
    return {
      success: false,
      reason: "ALREADY_PURCHASED",
      consumed: false,
      inventoryChanges: []
    };
  }

  // 2. 필요 자원 확인
  const missing = GetMissingResources(settings.cost);

  if (missing.length > 0) {
    return {
      success: false,
      reason: "INSUFFICIENT_RESOURCES",
      missing,
      consumed: false,
      inventoryChanges: []
    };
  }

  // 3. 자원 소비
  ConsumeResources(settings.cost);

  // 4. 구매 성공 확률 판정
  if (!RollSuccess(settings.successChance)) {
    return {
      success: false,
      reason: "PURCHASE_FAILED",
      consumed: true,
      inventoryChanges: []
    };
  }

  // 5. 상품 지급
  const inventoryChange = Inventory.AddUnit(itemId, 1);

  // 6. 인피니티 재료 구매 이력 기록
  if (settings.type === ShopItemTypes.INFINITY_MATERIAL) {
    purchasedInfinityMaterials.add(itemId);
  }

  return {
    success: true,
    consumed: true,
    reward: {
      type: "unit",
      unitId: itemId
    },
    inventoryChanges: [inventoryChange]
  };
}

// 인피니티 재료 구매 이력 초기화
export function ClearPurchaseHistory() {
  purchasedInfinityMaterials.clear();
}
