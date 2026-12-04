import { Grades, UnitsByGrade, GachaSettings, Resources } from "../data/GameData.js";
import Inventory from "./Inventory.js";
import { RemoveResource, GetResourceCount } from "./ResourceSystem.js";

// 노말 + 매직 통합 추첨 풀
const NORMAL_MAGIC_POOL = [
  ...UnitsByGrade[Grades.NORMAL],
  ...UnitsByGrade[Grades.MAGIC]
];

// 무작위 유닛 선택
function PickRandom(pool) {
  const index = Math.floor(Math.random() * pool.length);
  return pool[index];
}

// 갓챠 공통 처리
function ExecuteGacha(unitPool, settings) {
  // 목재 소비
  if (!RemoveResource(Resources.LUMBER, settings.lumberCost)) {
    return {
      success: false,
      type: "GACHA",
      reason: "INSUFFICIENT_RESOURCE",
      consumed: false,
      inventoryChanges: [],
      resourceChanges: []
    };
  }

   const lumberCount = GetResourceCount(Resources.LUMBER);
   const resourceChanges = [
        {
            resourceId: Resources.LUMBER,
            amount: -settings.lumberCost,
            count: lumberCount
        }
    ];

  // 성공 확률 판정
  if (Math.random() >= settings.successChance) {
    return {
      success: false,
      type: "GACHA",
      reason: "GACHA_FAILED",
      gachaName: settings.gachaName,
      consumed: true,
      inventoryChanges: [],
      resourceChanges
    };
  }

  // 무작위 유닛 지급
  const targetId = PickRandom(unitPool);
  const inventoryChange = Inventory.AddUnit(targetId, 1);

  return {
    success: true,
    type: "GACHA",
    consumed: true,
    reward: {
      type: "unit",
      unitId: targetId
    },
    inventoryChanges: [inventoryChange],
    resourceChanges
  };
}

function ExecuteUniqueGacha(settings) {
  // 목재 소비
  if (!RemoveResource(Resources.LUMBER, settings.lumberCost)) {
    return {
      success: false,
      type: "GACHA",
      reason: "INSUFFICIENT_RESOURCE",
      consumed: false,
      inventoryChanges: [],
      resourceChanges: []
    };
  }

  const lumberCount = GetResourceCount(Resources.LUMBER);
  const resourceChanges = [
    {
      resourceId: Resources.LUMBER,
      amount: -settings.lumberCost,
      count: lumberCount
    }
  ];

  // 결과 판정
  const roll = Math.random();

  let unitPool;

  if (roll < settings.uniqueChance) {
    unitPool = UnitsByGrade[Grades.UNIQUE];
  } else if (roll < settings.uniqueChance + settings.specialUniqueChance) {
    unitPool = UnitsByGrade[Grades.SPECIAL_UNIQUE];
  } else {
    return {
      success: false,
      type: "GACHA",
      reason: "GACHA_FAILED",
      gachaName: settings.gachaName,
      consumed: true,
      inventoryChanges: [],
      resourceChanges
    };
  }

  // 무작위 유닛 지급
  const targetId = PickRandom(unitPool);
  const inventoryChange = Inventory.AddUnit(targetId, 1);

  return {
    success: true,
    type: "GACHA",
    consumed: true,
    reward: {
      type: "unit",
      unitId: targetId
    },
    inventoryChanges: [inventoryChange],
    resourceChanges
  };
}

// 갓챠 분기
export function Gacha(targetId) {
  switch (targetId) {
    case "normalmagic":
      return ExecuteGacha(
        NORMAL_MAGIC_POOL,
        GachaSettings.normalMagic
      );

    case "rare":
      return ExecuteGacha(
        UnitsByGrade[Grades.RARE],
        GachaSettings.rare
      );

    case "unique":
      return ExecuteUniqueGacha(GachaSettings.unique);

    default:
      return {
        success: false,
        type: "GACHA",
        reason: "INVALID_GACHA_TARGET",
        consumed: false,
        inventoryChanges: [],
        resourceChanges: []
      };
  }
}
