import { Grades, UnitsByGrade, GachaSettings, Resources } from "../data/GameData.js";
import Utils from "../utils/Utils.js";
import Inventory from "./Inventory.js";
import ResourceSystem from "./ResourceSystem.js";

const gachaStatistics = {
    normalMagic: {
        success: 0,
        failure: 0
    },
    rare: {
        success: 0,
        failure: 0
    },
    unique: {
        success: 0,
        failure: 0
    }   
};

const NORMAL_MAGIC_POOL = [
    ...UnitsByGrade[Grades.NORMAL],
    ...UnitsByGrade[Grades.MAGIC]
];

const NINJA_GACHA_POOL = {
    ninja_scroll_2: Grades.RARE,
    ninja_scroll_3: Grades.UNIQUE,
    ninja_scroll_4: Grades.HIDDEN,
    ninja_scroll_5: Grades.LEGEND
}

function PickRandom(pool) {
    const index = Math.floor(Math.random() * pool.length);
    return pool[index];
}

function GetStatistics(targetId) {
    const statistics = gachaStatistics[targetId];

    if (!statistics) return null;

    return {
        type: "STATISTIC",
        targetId,
        data: { ...statistics }
    }
}

function ExecuteNormalMagicGacha() {
    const settings = GachaSettings.normalMagic;

    // 목재 소비
    if (!ResourceSystem.RemoveResource(Resources.LUMBER, settings.lumberCost)) {
        return {
            success: false,
            type: "GACHA",
            reason: "INSUFFICIENT_RESOURCE_LUMBER",
        };
    }

    const lumberCount = ResourceSystem.GetResourceCount(Resources.LUMBER);
    const resourceChanges = [
        {
            resourceId: Resources.LUMBER,
            amount: -settings.lumberCost,
            count: lumberCount
        }
    ];

    // 성공 확률 판정
    if (Math.random() >= settings.successChance) {
        gachaStatistics.normalMagic.failure++;
        return {
            success: false,
            type: "GACHA",
            reason: "GACHA_FAILED",
            gachaName: settings.gachaName,
            resourceChanges
        };
    }

    // 무작위 유닛 지급
    const unitPool = NORMAL_MAGIC_POOL;
    const targetId = PickRandom(unitPool);
    const inventoryChange = Inventory.AddUnit(targetId, 1);
    gachaStatistics.normalMagic.success++;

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

function ExecuteRareGacha() {
    const settings = GachaSettings.rare;

    // 목재 소비
    if (!ResourceSystem.RemoveResource(Resources.LUMBER, settings.lumberCost)) {
        return {
            success: false,
            type: "GACHA",
            reason: "INSUFFICIENT_RESOURCE_LUMBER",
        };
    }

    const lumberCount = ResourceSystem.GetResourceCount(Resources.LUMBER);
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
        gachaStatistics.rare.success++;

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

    gachaStatistics.rare.failure++;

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
        resourceChanges
    };
}

function ExecuteUniqueGacha() {
    const settings = GachaSettings.unique;

    // 목재 소비
    if (!ResourceSystem.RemoveResource(Resources.LUMBER, settings.lumberCost)) {
        return {
            success: false,
            type: "GACHA",
            reason: "INSUFFICIENT_RESOURCE_LUMBER",
        };
    }

    const lumberCount = ResourceSystem.GetResourceCount(Resources.LUMBER);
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
    let targetId;

    if (roll < settings.successChance) {
        const roll2 = Math.random();
        if (roll2 < settings.uniqueChance) {
            unitPool = UnitsByGrade[Grades.UNIQUE];
            targetId = PickRandom(unitPool);
        }else if (roll2 < (settings.uniqueChance + settings.specialKabutoChance)) {
            targetId = "special_kabuto";
        }else {
            targetId = "special_tobi";
        }
    }else {
        gachaStatistics.unique.failure++;
        return {
            success: false,
            type: "GACHA",
            reason: "GACHA_FAILED",
            gachaName: settings.gachaName,
            resourceChanges
        };
    }

    // 무작위 유닛 지급
    const inventoryChange = Inventory.AddUnit(targetId, 1);
    gachaStatistics.unique.success++;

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

function ExecuteChakraGacha() {
    const settings = GachaSettings.chakra;

    // 자원 보유량 확인
    if (!ResourceSystem.HasResource(Resources.GOLD, settings.goldCost)) {
        return {
            success: false,
            type: "GACHA",
            reason: "INSUFFICIENT_RESOURCE_GOLD",
        };
    }
    if (!ResourceSystem.HasResource(Resources.LUMBER, settings.lumberCost)) {
        return {
            success: false,
            type: "GACHA",
            reason: "INSUFFICIENT_RESOURCE_LUMBER",
        };
    }

    // 자원 소비
    ResourceSystem.RemoveResource(Resources.GOLD, settings.goldCost);
    ResourceSystem.RemoveResource(Resources.LUMBER, settings.lumberCost);

    const resourceChanges = [
        {
            resourceId: Resources.GOLD,
            amount: -settings.goldCost,
            count: ResourceSystem.GetResourceCount(Resources.GOLD)
        },
        {
            resourceId: Resources.LUMBER,
            amount: -settings.lumberCost,
            count: ResourceSystem.GetResourceCount(Resources.LUMBER)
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

function ExecuteNinjaScrollGacha(targetId) {
    const owned = Inventory.GetCount(targetId);

    if (owned < 1) {
        return {
            success: false,
            type: "GACHA",
            reason: "INSUFFICIENT_RESOURCE_UNIT",
        };
    }

    const inventoryChanges = [];

    inventoryChanges.push(
        Inventory.RemoveUnit(targetId, 1)
    );

    const unitId = Utils.PickRandomUnit(NINJA_GACHA_POOL[targetId]);
    inventoryChanges.push(
        Inventory.AddUnit(unitId, 1)
    );

    const bonusRewards = Utils.GiveUnitBonusRewards(unitId);
    inventoryChanges.push(...bonusRewards.inventoryChanges);

    return {
        success: true,
        type: "GACHA",
        rewards: [
            {
                type: "unit",
                unitId
            }
        ],
        inventoryChanges,
    };
}


// 갓챠 분기
function Gacha(targetId) {
    switch (targetId) {
        case "normalMagic":
            return ExecuteNormalMagicGacha();

        case "rare":
            return ExecuteRareGacha();

        case "unique":
            return ExecuteUniqueGacha();

        case "chakra":
            return ExecuteChakraGacha();

        case "ninja_scroll_2":
        case "ninja_scroll_3":
        case "ninja_scroll_4":
        case "ninja_scroll_5":
            return ExecuteNinjaScrollGacha(targetId);
        
        default:
            return {
                success: false,
                type: "GACHA",
                reason: "INVALID_GACHA_TARGET",
            };
    }
}

function Reset() {
    for (const statistics of Object.values(gachaStatistics)) {
        statistics.success = 0;
        statistics.failure = 0;
    }
}

const GachaSystem = {
    Gacha,
    GetStatistics,
    Reset
};

export default GachaSystem;