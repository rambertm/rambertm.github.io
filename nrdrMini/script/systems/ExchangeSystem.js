import { Units, Resources, PodkunExchangeSettings, UnitsByGrade, Grades } from "../data/GameData.js";
import Inventory from "./Inventory.js";
import { AddResource, RemoveResource, GetResourceCount } from "./ResourceSystem.js";

const remainingCounts = new Map();

function CanStartExchange(exchangeId) {
    if (!remainingCounts.has(exchangeId)) return true;

    return remainingCounts.get(exchangeId) > 0;
}

function ConsumeExchange(exchangeId) {
    const count = remainingCounts.get(exchangeId);

    if (count === undefined) return;

    remainingCounts.set(exchangeId, count - 1);
}

function GetRemainingCount(exchangeId) {
    return remainingCounts.get(exchangeId);
}

// 무작위 유닛 선택
function PickRandom(pool) {
    const index = Math.floor(Math.random() * pool.length);
    return pool[index];
}

// 팟쿤 소비
function ConsumePodkun() {
    if (!RemoveResource(Resources.PODKUN, 1)) {
        return null;
    }

    return {
        resourceId: Resources.PODKUN,
        amount: -1,
        count: GetResourceCount(Resources.PODKUN)
    };
}

// 확률 판정
function RollSuccess(successChance) {
    return Math.random() < successChance;
}

// 교환 실패 결과
function CreateFailureResult(reason, inventoryChanges = [], resourceChanges = []) {
    return {
        success: false,
        type: "EXCHANGE",
        reason,
        inventoryChanges,
        resourceChanges
    };
}

// 인벤토리 변경 내역 합산
function MergeInventoryChanges(inventoryChanges) {
    const changesByUnit = new Map();

    for (const change of inventoryChanges) {
        const existing = changesByUnit.get(change.unitId);

        if (existing) {
            existing.amount += change.amount;
            existing.count = change.count;
        } else {
            changesByUnit.set(change.unitId, { ...change });
        }
    }

    return [...changesByUnit.values()];
}

// 자원 변경 내역 합산
function MergeResourceChanges(resourceChanges) {
    const changesByResource = new Map();

    for (const change of resourceChanges) {
        const existing = changesByResource.get(change.resourceId);

        if (existing) {
            existing.amount += change.amount;
            existing.count = change.count;
        } else {
            changesByResource.set(change.resourceId, { ...change });
        }
    }

    return [...changesByResource.values()];
}

// NORMAL 또는 MAGIC 등급의 무작위 유닛 교환
function ExchangePodkunForUnit(grade) {
    const resourceChange = ConsumePodkun();

    if (!resourceChange) {
        return CreateFailureResult("INSUFFICIENT_RESOURCE");
    }

    const unitPool = UnitsByGrade[grade];
    const targetId = PickRandom(unitPool);
    const inventoryChange = Inventory.AddUnit(targetId, 1);

    return {
        success: true,
        type: "EXCHANGE",
        rewards: [
            {
                type: "unit",
                unitId: targetId
            }
        ],
        inventoryChanges: [inventoryChange],
        resourceChanges: [resourceChange]
    };
}

// NORMAL 또는 MAGIC 대량 교환
function ExchangePodkunForUnits(grade, amount) {
    const rewards = [];
    const inventoryChanges = [];
    const resourceChanges = [];

    for (let i = 0; i < amount; i++) {
        const result = ExchangePodkunForUnit(grade);

        if (!result.success) {
            break;
        }

        rewards.push(...result.rewards);
        inventoryChanges.push(...result.inventoryChanges);
        resourceChanges.push(...result.resourceChanges);
    }

    if (rewards.length === 0) {
        return CreateFailureResult("INSUFFICIENT_RESOURCE");
    }

    return {
        success: true,
        type: "EXCHANGE",
        rewards,
        inventoryChanges: MergeInventoryChanges(inventoryChanges),
        resourceChanges: MergeResourceChanges(resourceChanges)
    };
}

// NORMAL / MAGIC 반반 교환
function ExchangePodkunForNormalMagic() {
    const podkunCount = GetResourceCount(Resources.PODKUN);
    const exchangeAmount = Math.floor(podkunCount / 2);

    if (exchangeAmount === 0) {
        return CreateFailureResult("INSUFFICIENT_RESOURCE");
    }

    const normalResult = ExchangePodkunForUnits(Grades.NORMAL, exchangeAmount);
    const magicResult = ExchangePodkunForUnits(Grades.MAGIC, exchangeAmount);

    const rewards = [
        ...(normalResult.rewards ?? []),
        ...(magicResult.rewards ?? [])
    ];

    const inventoryChanges = [
        ...normalResult.inventoryChanges,
        ...magicResult.inventoryChanges
    ];

    const resourceChanges = [
        ...normalResult.resourceChanges,
        ...magicResult.resourceChanges
    ];

    return {
        success: rewards.length > 0,
        type: "EXCHANGE",
        rewards,
        inventoryChanges: MergeInventoryChanges(inventoryChanges),
        resourceChanges: MergeResourceChanges(resourceChanges)
    };
}

// 기본 차크라 교환
function ExchangePodkunForBasicChakra() {
    const settings = PodkunExchangeSettings.basicChakra;
    const resourceChange = ConsumePodkun();

    if (!resourceChange) {
        return CreateFailureResult("INSUFFICIENT_RESOURCE");
    }

    if (!RollSuccess(settings.successChance)) {
        return CreateFailureResult("EXCHANGE_FAILED_CHAKRA", [], [resourceChange]);
    }

    const inventoryChange = Inventory.AddUnit(settings.targetId, 1);

    return {
        success: true,
        type: "EXCHANGE",
        rewards: [
            {
                type: "unit",
                unitId: settings.targetId
            }
        ],
        inventoryChanges: [inventoryChange],
        resourceChanges: [resourceChange]
    };
}

// 목재 교환
function ExchangePodkunForLumber() {
    const settings = PodkunExchangeSettings.lumber;
    const podkunChange = ConsumePodkun();

    if (!podkunChange) {
        return CreateFailureResult("INSUFFICIENT_RESOURCE");
    }

    if (!RollSuccess(settings.successChance)) {
        return CreateFailureResult("EXCHANGE_FAILED_LUMBER", [], [podkunChange]);
    }

    const amount = settings.amount;
    const lumberCount = AddResource(settings.resourceId, amount);

    const resourceChanges = [
        podkunChange,
        {
            resourceId: settings.resourceId,
            amount,
            count: lumberCount
        }
    ];

    return {
        success: true,
        type: "EXCHANGE",
        rewards: [
            {
                type: "resource",
                resourceId: settings.resourceId,
                amount
            }
        ],
        inventoryChanges: [],
        resourceChanges
    };
}

function ExchangeEveryNormalMagicUnitForPodkun(command) {
    const { targetId, shortcut } = command;

    if (!CanStartExchange(targetId)) {
        return {
            success: false,
            type: "EXCHANGE",
            reason: "ALREADY_USED_PODKUN_EXCHANGE",
            inventoryChanges: [],
            resourceChanges: []
        };
    }

    const inventory = Inventory.GetAll();

    const inventoryChanges = [];
    let normalCount = 0;
    let magicCount = 0;
    let totalPodkun = 0;


    for (const [unitId, amount] of Object.entries(inventory)) {
        const grade = Units[unitId].grade;

        if (grade === Grades.NORMAL) {
            normalCount += amount;
        } else if (grade === Grades.MAGIC) {
            magicCount += amount;
        } else {
            continue;
        }

        totalPodkun += amount;

        inventoryChanges.push(
            Inventory.RemoveUnit(unitId, amount)
        );
    }

    if (totalPodkun === 0) {
        return {
            success: false,
            type: "EXCHANGE",
            reason: "NO_EXCHANGE_UNIT",
            inventoryChanges: [],
            resourceChanges: []
        };
    }

    const resourceChanges = [
        {
            resourceId: Resources.PODKUN,
            amount: totalPodkun,
            count: AddResource(Resources.PODKUN, totalPodkun)
        }
    ];

    ConsumeExchange(targetId);

    return {
        success: true,
        type: "EXCHANGE",
        subType: "PODKUN_BULK_EXCHANGE",
        rewards: [
            {
                type: "resource",
                resourceId: Resources.PODKUN,
                amount: totalPodkun
            }
        ],
        stockChanges: [
            {
                shortcut,
                count: GetRemainingCount(targetId)
            }
        ],
        inventoryChanges,
        resourceChanges,
        exchangeDetails: {
            normalCount,
            magicCount
        }
    };
}

function ResetAll() {
    remainingCounts.clear();

    for (const [exchangeId, settings] of Object.entries(PodkunExchangeSettings)) {
        if (settings.limit === undefined) continue;

        remainingCounts.set(exchangeId, settings.limit);
    }
}

// 팟쿤 교환 분기
function Exchange(command) {
    switch (command.targetId) {
        case "normal":
            return ExchangePodkunForUnits(Grades.NORMAL, command.amount);

        case "magic":
            return ExchangePodkunForUnits(Grades.MAGIC, command.amount);

        case "normalMagic":
            return ExchangePodkunForNormalMagic();

        case "basic_chakra":
            return ExchangePodkunForBasicChakra();

        case "lumber":
            return ExchangePodkunForLumber();

        case "podkun1":
        case "podkun2":
            return ExchangeEveryNormalMagicUnitForPodkun(command);

        default:
            return CreateFailureResult("INVALID_EXCHANGE_TARGET");
    }
}

const ExchangeSystem = {
    Exchange,
    ResetAll,
    GetRemainingCount
};

export default ExchangeSystem;
