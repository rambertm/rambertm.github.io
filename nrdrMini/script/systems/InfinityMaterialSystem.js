import { Units, Grades, InfinityMaterialSettings, UnitsByGrade } from "../data/GameData.js";
import Inventory from "./Inventory.js";
import { GetResourceCount, RemoveResource } from "./ResourceSystem.js";

const remainingCounts = new Map();

function ValidateItemId(itemId) {
    if (typeof itemId !== "string" || !Object.hasOwn(Units, itemId) || Units[itemId].grade !== Grades.INFINITY_MAT) {
        throw new Error(`[InfinityMaterialSystem] Invalid item ID: ${itemId}`);
    }
}

function CanBuyInfinityMaterial(itemId) {
    return remainingCounts.get(itemId) > 0;
}

function ConsumeInfinityMaterialStock(itemId) {
    const count = remainingCounts.get(itemId);

    if (count === undefined) return;

    remainingCounts.set(itemId, count - 1);
}

function GetRemainingCount(itemId) {
    return remainingCounts.get(itemId);
}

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

function Buy(itemId) {
    ValidateItemId(itemId);

    const cost = InfinityMaterialSettings.cost;

    if (!CanBuyInfinityMaterial(itemId)) {
        return {
            success: false,
            type: "INFINITY_MATERIALS",
            reason: "ALREADY_PURCHASED",
            inventoryChanges: [],
            resourceChanges: []
        };
    }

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

    const resourceChanges = ConsumeResources(cost);

    const inventoryChange = Inventory.AddUnit(itemId, 1);

    ConsumeInfinityMaterialStock(itemId);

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

function ResetAll() {
    remainingCounts.clear();

    const infinityMaterials = UnitsByGrade[Grades.INFINITY_MAT];
    const limit = InfinityMaterialSettings.limit;

    for (const itemId of infinityMaterials) {
        remainingCounts.set(itemId, limit);
    }
}

const InfinityMaterialSystem = {
    Buy,
    GetRemainingCount,
    ResetAll
};

export default InfinityMaterialSystem;
