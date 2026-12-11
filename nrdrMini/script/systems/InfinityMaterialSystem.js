import { Units, Grades, InfinityMaterialSettings } from "../data/GameData.js";
import Inventory from "./Inventory.js";
import { GetResourceCount, RemoveResource } from "./ResourceSystem.js";

// 게임 내 구매한 인피니티 재료
const purchasedInfinityMaterials = new Set();

// 상품 ID 유효성 검사
function ValidateItemId(itemId) {
    if (typeof itemId !== "string" || !Object.hasOwn(Units, itemId) || Units[itemId].grade !== Grades.INFINITY_MAT) {
        throw new Error(`[InfinityMaterialSystem] Invalid item ID: ${itemId}`);
    }
}

// 인피니티 재료 구매 여부 확인
function HasAlreadyPurchased(itemId) {
    return purchasedInfinityMaterials.has(itemId);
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
    const resourceChanges = [];

    for (const [resourceId, amount] of Object.entries(cost)) {
        RemoveResource(resourceId, amount);
        resourceChanges.push({
            resourceId,
            amount,
            count: GetResourceCount(resourceId)
        });
    }

    return resourceChanges
}

// 상품 구매
function Buy(itemId) {
    ValidateItemId(itemId);

    const cost = InfinityMaterialSettings.cost;

    // 1. 구매 제한 확인
    if (HasAlreadyPurchased(itemId)) {
        return {
            success: false,
            type: "INFINITY_MATERIALS",
            reason: "ALREADY_PURCHASED",
            inventoryChanges: [],
            resourceChanges: []
        };
    }

    // 2. 필요 자원 확인
    const missing = GetMissingResources(cost);

    if (missing.length > 0) {
        return {
            success: false,
            type: "INFINITY_MATERIALS",
            reason: "INSUFFICIENT_RESOURCES",
            missing,
            inventoryChanges: [],
            resourceChanges: []
        };
    }

    // 3. 자원 소비
    const resourceChanges = ConsumeResources(cost);

    // 4. 상품 지급
    const inventoryChange = Inventory.AddUnit(itemId, 1);

    // 5. 인피니티 재료 구매 이력 기록
    purchasedInfinityMaterials.add(itemId);

    return {
        success: true,
        type: "INFINITY_MATERIALS",
        reward: {
            type: "unit",
            unitId: itemId
        },
        inventoryChanges: [inventoryChange],
        resourceChanges
    };
}

// 인피니티 재료 구매 이력 초기화
function ClearPurchaseHistory() {
    purchasedInfinityMaterials.clear();
}

const ShopSystem = {
    Buy,
    ClearPurchaseHistory
};

export default ShopSystem;
