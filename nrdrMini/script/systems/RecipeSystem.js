import { Grades, Units, UncraftSettings } from "../data/GameData.js";
import Inventory from "./Inventory.js";
import { AddResource } from "./ResourceSystem.js";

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

export function Craft(targetId) {
  ValidateTargetId(targetId);

  const recipe = Units[targetId].recipe;
  const missing = [];

  // 재료 보유량 확인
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

  // 재료 부족
  if (missing.length > 0) {
    return {
      success: false,
      reason: "INSUFFICIENT_MATERIALS",
      missing,
      inventoryChanges: [],
      resourceChanges: []
    };
  }

  const inventoryChanges = [];

  // 재료 소비
  for (const [materialId, required] of Object.entries(recipe)) {
    inventoryChanges.push(Inventory.RemoveUnit(materialId, required));
  }

  // 결과물 지급
  inventoryChanges.push(Inventory.AddUnit(targetId, 1));

  return {
    success: true,
    targetId,
    inventoryChanges,
    resourceChanges: []
  };
}

export function Uncraft(targetId) {
  ValidateTargetId(targetId);

  if (Units[targetId].grade !== Grades.MAGIC) {
    return {
      success: false,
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
      reason: "UNCRAFT_FAILED",
      consumed: true,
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

  if (bonusLumber) {
    const amount = UncraftSettings.bonusLumberAmount;

    resourceChanges.push({
      resourceId: Resources.LUMBER,
      amount,
      count: AddResource(Resources.LUMBER, amount)
    });
  }

  return {
    success: true,
    targetId,
    returnedMaterialId,
    bonusLumber,
    consumed: true,
    inventoryChanges,
    resourceChanges,
  };
}
