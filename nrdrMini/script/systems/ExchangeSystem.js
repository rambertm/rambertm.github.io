import { Resources, PodkunExchangeSettings, UnitsByGrade, Grades } from "../data/GameData.js";
import Inventory from "./Inventory.js";
import { AddResource, RemoveResource, GetResourceCount } from "./ResourceSystem.js";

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
function CreateFailureResult(reason, consumed, inventoryChanges = [], resourceChanges = []) {
    return {
        success: false,
        type: "EXCHANGE",
        reason,
        consumed,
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
        return CreateFailureResult("INSUFFICIENT_RESOURCE", false);
    }

    const unitPool = UnitsByGrade[grade];
    const targetId = PickRandom(unitPool);
    const inventoryChange = Inventory.AddUnit(targetId, 1);

    return {
        success: true,
        type: "EXCHANGE",
        consumed: true,
        reward: {
            type: "unit",
            unitId: targetId
        },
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

        rewards.push(result.reward);
        inventoryChanges.push(...result.inventoryChanges);
        resourceChanges.push(...result.resourceChanges);
    }

    if (rewards.length === 0) {
        return CreateFailureResult("INSUFFICIENT_RESOURCE", false);
    }

    return {
        success: true,
        type: "EXCHANGE",
        consumed: true,
        consumedAmount: rewards.length,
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
        return CreateFailureResult("INSUFFICIENT_RESOURCE", false);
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
        consumed: rewards.length > 0,
        consumedAmount: rewards.length,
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
        return CreateFailureResult("INSUFFICIENT_RESOURCE", false);
    }

    if (!RollSuccess(settings.successChance)) {
        return CreateFailureResult("EXCHANGE_FAILED_CHAKRA", true, [], [resourceChange]);
    }

    const inventoryChange = Inventory.AddUnit(settings.targetId, 1);

    return {
        success: true,
        type: "EXCHANGE",
        consumed: true,
        reward: {
            type: "unit",
            unitId: settings.targetId
        },
        inventoryChanges: [inventoryChange],
        resourceChanges: [resourceChange]
    };
}

// 목재 교환
// 목재 교환
function ExchangePodkunForLumber() {
    const settings = PodkunExchangeSettings.lumber;
    const podkunChange = ConsumePodkun();

    if (!podkunChange) {
        return CreateFailureResult("INSUFFICIENT_RESOURCE", false);
    }

    if (!RollSuccess(settings.successChance)) {
        return CreateFailureResult("EXCHANGE_FAILED_LUMBER", true, [], [podkunChange]);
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
        consumed: true,
        reward: {
            type: "resource",
            resourceId: settings.resourceId,
            amount
        },
        inventoryChanges: [],
        resourceChanges
    };
}

// 팟쿤 교환 분기
export function Exchange(command) {
    switch (command.targetId) {
        case "normal":
            return ExchangePodkunForUnits(Grades.NORMAL, command.amount);

        case "magic":
            return ExchangePodkunForUnits(Grades.MAGIC, command.amount);

        case "normalmagic":
            return ExchangePodkunForNormalMagic();

        case "basic_chakra":
            return ExchangePodkunForBasicChakra();

        case "lumber":
            return ExchangePodkunForLumber();

        default:
            return CreateFailureResult("INVALID_EXCHANGE_TARGET", false);
    }
}
