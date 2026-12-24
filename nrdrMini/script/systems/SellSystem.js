import { Units, SellSettings, SellUnitSettings, Resources } from "../data/GameData.js";
import Inventory from "./Inventory.js";
import { AddResource } from "./ResourceSystem.js";

function ValidateUnitId(unitId) {
    if (typeof unitId !== "string" || !Object.hasOwn(Units, unitId)) {
        throw new Error(`[SellSystem] Invalid unit ID: ${unitId}`);
    }
}

function RollSuccess(successChance) {
    return Math.random() < successChance;
}

// 유닛 판매
function Sell(unitId) {
    // 1. 유닛 ID 확인
    ValidateUnitId(unitId);

    const unit = Units[unitId];
    
     const settings = SellUnitSettings[unitId] ?? SellSettings[unit.grade];

    // 2. 판매 가능 등급 확인
    if (!settings) {
        return {
            success: false,
            type: "SELL",
            reason: "NOT_SELLABLE",
            inventoryChanges: [],
            resourceChanges: []
        };
    }

    // 3. 판매 대상 소비
    const consumedUnit = Inventory.RemoveUnit(unitId, 1);

    if (!consumedUnit) {
        return {
            success: false,
            type: "SELL",
            reason: "INSUFFICIENT_TARGET",
            inventoryChanges: [],
            resourceChanges: []
        };
    }

    const rewards = [];
    const inventoryChanges = [consumedUnit];
    const resourceChanges = [];

    // 4. 1차 판정: 판매 성공 여부
    if (RollSuccess(settings.successChance)) {
        // 팟쿤 지급

        resourceChanges.push({
            resourceId: Resources.PODKUN,
            amount: settings.podkunAmount,
            count: AddResource(Resources.PODKUN, settings.podkunAmount)
        });

        rewards.push({
            type: "resource",
            resourceId: Resources.PODKUN,
            amount: settings.podkunAmount
        });

        // 5. 2차 판정: 목재 보너스
        if (RollSuccess(settings.bonusLumberChance)) {
            resourceChanges.push({
                resourceId: Resources.LUMBER,
                amount: settings.bonusLumberAmount,
                count: AddResource(Resources.LUMBER, settings.bonusLumberAmount)
            });

            rewards.push({
                type: "resource",
                resourceId: Resources.LUMBER,
                amount: settings.bonusLumberAmount
            });
        }

        return {
            success: true,
            type: "SELL",
            rewards,
            inventoryChanges,
            resourceChanges
        };
    }

    // 6. 유니크 판매 실패 시 특별 보상 판정
    if (settings.failureReward) {
        const failureReward = settings.failureReward;

        if (RollSuccess(failureReward.chance)) {
            const inventoryChange = Inventory.AddUnit(failureReward.unitId, 1);

            inventoryChanges.push(inventoryChange);

            rewards.push({
                type: "unit",
                unitId: failureReward.unitId,
                amount: 1
            });
        }
    }

    return {
        success: false,
        type: "SELL",
        reason: "SELL_FAILED",
        rewards,
        inventoryChanges,
        resourceChanges
    };
}

const SellSystem = {
    Sell
};

export default SellSystem;