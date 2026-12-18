import { Grades, Units, UncraftSettings, Resources } from "../data/GameData.js";
import Inventory from "./Inventory.js";
import { AddResource, RemoveResource, GetResourceCount } from "./ResourceSystem.js";

function ValidateTargetId(targetId) {
    if (typeof targetId !== "string" || !Object.hasOwn(Units, targetId) || !Units[targetId].recipe) {
        throw new Error(`[RecipeSystem] Invalid recipe target ID: ${targetId}`);
    }
}

function RollSuccess(successChance) {
    return Math.random() < successChance;
}

function PickRandom(pool) {
    const index = Math.floor(Math.random() * pool.length);
    return pool[index];
}

function Craft(targetId) {
    ValidateTargetId(targetId);

    const unit = Units[targetId];
    const recipe = unit.recipe;
    const resourceNeed = unit.resourceNeed ?? {};

    const missing = [];
    const missingResources = [];

    // 유닛 재료 보유량 확인
    for (const [materialId, required] of Object.entries(recipe)) {
        const owned = Inventory.GetCount(materialId);

        if (owned < required) {
            missing.push({
                unitId: materialId,
                name: Units[materialId].name,
                required,
                owned,
                shortage: required - owned
            });
        }
    }

    // 자원 보유량 확인
    for (const [resourceId, required] of Object.entries(resourceNeed)) {
        const owned = GetResourceCount(resourceId);

        if (owned < required) {
            missingResources.push({
                resourceId,
                required,
                owned,
                shortage: required - owned
            });
        }
    }

    // 재료 부족
    if (missing.length > 0 || missingResources.length > 0) {
        return {
            success: false,
            type: "CRAFT",
            reason: "INSUFFICIENT_MATERIALS",
            missing,
            missingResources,
            inventoryChanges: [],
            resourceChanges: []
        };
    }

    const inventoryChanges = [];
    const resourceChanges = [];

    // 유닛 재료 소비
    for (const [materialId, required] of Object.entries(recipe)) {
        inventoryChanges.push(
            Inventory.RemoveUnit(materialId, required)
        );
    }

    // 자원 소비
    for (const [resourceId, required] of Object.entries(resourceNeed)) {
        RemoveResource(resourceId, required);

        resourceChanges.push({
            resourceId,
            amount: -required,
            count: GetResourceCount(resourceId)
        });
    }

    // 결과물 지급
    inventoryChanges.push(
        Inventory.AddUnit(targetId, 1)
    );

    return {
        success: true,
        type: "CRAFT",
        targetId,
        inventoryChanges,
        resourceChanges
    };
}

function Uncraft(targetId) {
    ValidateTargetId(targetId);

    if (Units[targetId].grade !== Grades.MAGIC) {
        return {
            success: false,
            type: "UNCRAFT",
            reason: "NOT_UNCRAFTABLE",
            inventoryChanges: [],
            resourceChanges: []
        };
    }

    // 대상 유닛 소비
    const consumedUnit = Inventory.RemoveUnit(targetId, 1);

    if (!consumedUnit) {
        return {
            success: false,
            type: "UNCRAFT",
            reason: "INSUFFICIENT_TARGET",
            inventoryChanges: [],
            resourceChanges: []
        };
    }

    const inventoryChanges = [consumedUnit];

    // 1차 판정: 해체 성공 여부
    if (!RollSuccess(UncraftSettings.successChance)) {
        return {
            success: false,
            type: "UNCRAFT",
            reason: "UNCRAFT_FAILED",
            inventoryChanges,
            resourceChanges: []
        };
    }

    // 무작위 재료 선택
    const materialIds = Object.keys(Units[targetId].recipe);
    const returnedMaterialId = PickRandom(materialIds);

    inventoryChanges.push(Inventory.AddUnit(returnedMaterialId, 1));

    // 2차 판정: 목재 보너스
    const bonusLumber = RollSuccess(UncraftSettings.bonusLumberChance);
    const resourceChanges = [];
    let bonusLumberAmount = 0;

    if (bonusLumber) {
        bonusLumberAmount = UncraftSettings.bonusLumberAmount;

        resourceChanges.push({
            resourceId: Resources.LUMBER,
            amount: bonusLumberAmount,
            count: AddResource(Resources.LUMBER, bonusLumberAmount)
        });
    }

    return {
        success: true,
        type: "UNCRAFT",
        targetId,
        returnedMaterialId,
        bonusLumber,
        bonusLumberAmount,
        inventoryChanges,
        resourceChanges,
    };
}

const RecipeSystem = {
    Craft,
    Uncraft
};

export default RecipeSystem;