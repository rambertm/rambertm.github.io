import { MissionSettings } from "../data/GameData.js";
import ConditionSystem from "./ConditionSystem.js";

import { HasResource, RemoveResource, GetResourceCount, AddResource } from "./ResourceSystem.js";
import Inventory from "./Inventory.js";

const missionCounts = new Map();

function IncreaseMissionCount(missionId) {
    const count = missionCounts.get(missionId) ?? 0;
    missionCounts.set(missionId, count + 1);
}

// 미션 수행 가능 횟수 확인
function CanStartMission(missionId, settings) {
    const count = missionCounts.get(missionId) ?? 0;

    return count < settings.limit;
}

// 필요 자원 보유 여부 확인
function CheckCost(cost) {
    for (const [resourceId, amount] of Object.entries(cost ?? {})) {
        if (!HasResource(resourceId, amount)) {
            return false;
        }
    }

    return true;
}


// 필요 자원 소비
function ConsumeCost(cost) {
    const resourceChanges = [];

    for (const [resourceId, amount] of Object.entries(cost ?? {})) {
        RemoveResource(resourceId, amount);

        resourceChanges.push({
            resourceId,
            amount: -amount,
            count: GetResourceCount(resourceId)
        });
    }

    return resourceChanges;
}


// 보상 지급
function GrantRewards(rewardSettings) {
    const rewards = [];
    const inventoryChanges = [];
    const resourceChanges = [];

    for (const reward of rewardSettings ?? []) {
        switch (reward.type) {
            case "resource": {
                AddResource(reward.resourceId, reward.amount);

                resourceChanges.push({
                    resourceId: reward.resourceId,
                    amount: reward.amount,
                    count: GetResourceCount(reward.resourceId)
                });

                rewards.push({
                    type: "resource",
                    resourceId: reward.resourceId,
                    amount: reward.amount
                });

                break;
            }

            case "unit": {
                const inventoryChange = Inventory.AddUnit(
                    reward.unitId,
                    reward.amount ?? 1
                );

                inventoryChanges.push(inventoryChange);

                rewards.push({
                    type: "unit",
                    unitId: reward.unitId,
                    amount: reward.amount ?? 1
                });

                break;
            }

            case "randomUnit": {
                const randomIndex = Math.floor(
                    Math.random() * reward.unitIds.length
                );

                const unitId = reward.unitIds[randomIndex];

                const inventoryChange = Inventory.AddUnit(unitId, 1);

                inventoryChanges.push(inventoryChange);

                rewards.push({
                    type: "unit",
                    unitId,
                    amount: 1,
                });

                break;
            }
        }
    }

    return {
        rewards,
        inventoryChanges,
        rewardResourceChanges: resourceChanges
    };
}


// 실패 결과 생성
function CreateFailureResult(reason) {
    return {
        success: false,
        type: "MISSION",
        reason,
        rewards: [],
        inventoryChanges: [],
        resourceChanges: []
    };
}

function Start(missionId) {
    const settings = MissionSettings[missionId];

    // 미션 설정 확인
    if (!settings) {
        return CreateFailureResult("INVALID_MISSION");
    }

    // 미션 수행 횟수 확인
    if (!CanStartMission(missionId, settings)) {
        return CreateFailureResult("MISSION_LIMIT_REACHED");
    }

    // 자원 보유량 확인
    if (!CheckCost(settings.cost)) {
        return CreateFailureResult("INSUFFICIENT_RESOURCE");
    }

    // 클리어 조건 확인
    if (!ConditionSystem.EvaluateCondition(settings.clearCondition, Inventory.GetAll())) {
        return CreateFailureResult("CONDITION_NOT_MET");
    }

    // 자원 소비
    const resourceChanges = ConsumeCost(settings.cost);

    // 보상 지급
    const {
        rewards,
        inventoryChanges,
        rewardResourceChanges
    } = GrantRewards(settings.rewards);

    IncreaseMissionCount(missionId);

    return {
        success: true,
        type: "MISSION",
        rewards,
        inventoryChanges,
        resourceChanges: [
            ...resourceChanges,
            ...rewardResourceChanges
        ]
    };
}

function Reset(resetType) {
    for (const [missionId, settings] of Object.entries(MissionSettings)) {
        if (settings.resetType === resetType) {
            missionCounts.delete(missionId);
        }
    }
}

function ResetAll() {
    missionCounts.clear();
}

const MissionSystem = {
    Start,
    Reset,
    ResetAll
};

export default MissionSystem;
