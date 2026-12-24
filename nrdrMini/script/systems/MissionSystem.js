import { MissionSettings } from "../data/GameData.js";
import ConditionSystem from "./ConditionSystem.js";

import { HasResource, RemoveResource, GetResourceCount, AddResource } from "./ResourceSystem.js";
import Inventory from "./Inventory.js";

const remainingCounts = new Map();

function CanStartMission(missionId, settings) {
    if (settings.limit === undefined) return true;

    return remainingCounts.get(missionId) > 0;
}

function ConsumeMission(missionId) {
    const count = remainingCounts.get(missionId);

    if (count === undefined) return;

    remainingCounts.set(missionId, count - 1);
}

function GetRemainingCount(missionId) {
    return remainingCounts.get(missionId);
}

function CheckCost(cost) {
    for (const [resourceId, amount] of Object.entries(cost ?? {})) {
        if (!HasResource(resourceId, amount)) {
            return false;
        }
    }

    return true;
}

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

function Start(command) {
    const { targetId, shortcut } = command;

    const settings = MissionSettings[targetId];

    if (!settings) {
        return CreateFailureResult("INVALID_MISSION");
    }

    if (!CanStartMission(targetId, settings)) {
        return CreateFailureResult("MISSION_LIMIT_REACHED");
    }

    if (!CheckCost(settings.cost)) {
        return CreateFailureResult("INSUFFICIENT_RESOURCE");
    }

    if (!ConditionSystem.EvaluateCondition(settings.clearCondition, Inventory.GetAll())) {
        return CreateFailureResult("CONDITION_NOT_MET");
    }

    const resourceChanges = ConsumeCost(settings.cost);

    const {
        rewards,
        inventoryChanges,
        rewardResourceChanges
    } = GrantRewards(settings.rewards);

    ConsumeMission(targetId);

    return {
        success: true,
        type: "MISSION",
        stockChanges: [
            {
                shortcut,
                count: GetRemainingCount(targetId)
            }
        ],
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
            remainingCounts.set(missionId, settings.limit);
        }
    }
}

function ResetAll() {
    remainingCounts.clear();

    for (const [missionId, settings] of Object.entries(MissionSettings)) {
        if (settings.limit === undefined) continue;

        remainingCounts.set(missionId, settings.limit);
    }
}

const MissionSystem = {
    Start,
    Reset,
    ResetAll,
    GetRemainingCount
};

export default MissionSystem;