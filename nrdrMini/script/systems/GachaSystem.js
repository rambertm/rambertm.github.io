import { Grades, UnitsByGrade, GachaSettings, Resources } from "../data/GameData.js";
import Inventory from "./Inventory.js";
import { RemoveResource, GetResourceCount, HasResource } from "./ResourceSystem.js";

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
            reason: "INSUFFICIENT_RESOURCE_LUMBER",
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
        rewards: [
            {
                type: "unit",
                unitId: targetId
            }
        ]
        ,
        inventoryChanges: [inventoryChange],
        resourceChanges
    };
}

function ExecuteRareGacha(settings) {
    // 목재 소비
    if (!RemoveResource(Resources.LUMBER, settings.lumberCost)) {
        return {
            success: false,
            type: "GACHA",
            reason: "INSUFFICIENT_RESOURCE_LUMBER",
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

    const unitPool = UnitsByGrade[Grades.RARE];

    // 1차 성공 판정
    if (Math.random() < settings.successChance) {
        const targetId = PickRandom(unitPool);
        const inventoryChange = Inventory.AddUnit(targetId, 1);

        return {
            success: true,
            type: "GACHA",
            rewards: [
                {
                    type: "unit",
                    unitId: targetId
                }
            ],
            inventoryChanges: [inventoryChange],
            resourceChanges
        };
    }

    // 1차 실패 후 2차 보상 판정
    if (Math.random() < settings.ninjaScrollChance) {
        const targetId = "ninja_scroll_1";
        const inventoryChange = Inventory.AddUnit(targetId, 1);

        return {
            success: false,
            type: "GACHA",
            reason: "GACHA_FAILED_BUT_REWARDED",
            gachaName: settings.gachaName,
            rewards: [
                {
                    type: "unit",
                    unitId: targetId
                }
            ],
            inventoryChanges: [inventoryChange],
            resourceChanges
        };
    }

    // 1차 실패 및 2차 보상 실패
    return {
        success: false,
        type: "GACHA",
        reason: "GACHA_FAILED",
        gachaName: settings.gachaName,
        inventoryChanges: [],
        resourceChanges
    };
}

function ExecuteUniqueGacha(settings) {
    // 목재 소비
    if (!RemoveResource(Resources.LUMBER, settings.lumberCost)) {
        return {
            success: false,
            type: "GACHA",
            reason: "INSUFFICIENT_RESOURCE_LUMBER",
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
        rewards: [
            {
                type: "unit",
                unitId: targetId
            }
        ],
        inventoryChanges: [inventoryChange],
        resourceChanges
    };
}

function ExecuteChakraGacha(settings) {
    // 자원 보유량 확인
    if (!HasResource(Resources.GOLD, settings.goldCost)) {
        return {
            success: false,
            type: "GACHA",
            reason: "INSUFFICIENT_RESOURCE_GOLD",
            inventoryChanges: [],
            resourceChanges: []
        };
    }
    if (!HasResource(Resources.LUMBER, settings.lumberCost)) {
        return {
            success: false,
            type: "GACHA",
            reason: "INSUFFICIENT_RESOURCE_LUMBER",
            inventoryChanges: [],
            resourceChanges: []
        };
    }

    // 자원 소비
    RemoveResource(Resources.GOLD, settings.goldCost);
    RemoveResource(Resources.LUMBER, settings.lumberCost);

    const resourceChanges = [
        {
            resourceId: Resources.GOLD,
            amount: -settings.goldCost,
            count: GetResourceCount(Resources.GOLD)
        },
        {
            resourceId: Resources.LUMBER,
            amount: -settings.lumberCost,
            count: GetResourceCount(Resources.LUMBER)
        }
    ];

    const targetIds = [];

    if (Math.random() < settings.chakraChance) {
        targetIds.push("etc_chakra_element");

        if (Math.random() < settings.specialChakraChance) {
            targetIds.push(PickRandom([
                "etc_chakra_water",
                "etc_chakra_lightning",
                "etc_chakra_seal"
            ]));
        }
    } else if (Math.random() < settings.saradaChance) {
        targetIds.push("etc_sarada");
    }

    if (targetIds.length === 0) {
        return {
            success: false,
            type: "GACHA",
            reason: "GACHA_FAILED",
            gachaName: settings.gachaName,
            inventoryChanges: [],
            resourceChanges
        };
    }

    const inventoryChanges = targetIds.map(
        targetId => Inventory.AddUnit(targetId, 1)
    );

    return {
        success: true,
        type: "GACHA",
        rewards: targetIds.map(unitId => ({
            type: "unit",
            unitId
        })),
        inventoryChanges,
        resourceChanges
    };
}

// 갓챠 분기
export function Gacha(targetId) {
    switch (targetId) {
        case "normalmagic":
            return ExecuteGacha(NORMAL_MAGIC_POOL, GachaSettings.normalMagic);

        case "rare":
            return ExecuteRareGacha(GachaSettings.rare);

        case "unique":
            return ExecuteUniqueGacha(GachaSettings.unique);

        case "chakra":
            return ExecuteChakraGacha(GachaSettings.chakra);

        default:
            return {
                success: false,
                type: "GACHA",
                reason: "INVALID_GACHA_TARGET",
                inventoryChanges: [],
                resourceChanges: []
            };
    }
}
