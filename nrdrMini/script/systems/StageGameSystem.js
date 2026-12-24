import { UnitsByGrade, StageSettings, GameModes } from "../data/GameData.js";
import Inventory from "./Inventory.js";
import { AddResource, ClearResources } from "./ResourceSystem.js";
import InfinityMaterialSystem from "./InfinityMaterialSystem.js";

import InventoryUI from "../ui/InventoryUI.js";
import ResourceUI from "../ui/ResourceUI.js";
import MessageUI from "../ui/MessageUI.js";
import DialogueUI from "../ui/DialogueUI.js";
import CommandUI from "../ui/CommandUI.js";
import AudioManager from "../ui/AudioManager.js";
import SelectionInfoUI from "../ui/SelectionInfoUI.js";
import MissionSystem from "./MissionSystem.js";
import ConditionSystem from "./ConditionSystem.js";
import ExchangeSystem from "./ExchangeSystem.js";
import GachaSystem from "./GachaSystem.js";
import InputController from "../ui/InputController.js";

const GameStates = {
    IDLE: "idle",
    PREPARING: "preparing",
    PASSED: "passed",
    FAILED: "failed"
};

let displayMode;
let gameState = GameStates.IDLE;
let currentStageId = null;
let startedAt = null;
let endsAt = null;
let timerId = null;
let displayTimerId = null;
let stageResult = null;

// ----------------------------------------
// Internal Helpers
// ----------------------------------------

function PickRandom(items) {
    const index = Math.floor(Math.random() * items.length);
    return items[index];
}

// ----------------------------------------
// Initial Rewards
// ----------------------------------------

function PickRandomUnit(grade) {
    const pool = UnitsByGrade[grade];

    if (!pool || pool.length === 0) {
        return null;
    }

    return PickRandom(pool);
}

function ResolveRewardUnitId(reward) {
    switch (reward.type) {
        case "fixed":
            return reward.unitId;

        case "random":
            return PickRandomUnit(reward.grade);

        default:
            return null;
    }
}

function GiveUnitBonusRewards(unitId, settings, inventoryChanges, rewardUnits) {
    const bonusRewards = settings.initialRewards?.bonusRewards;

    if (!bonusRewards?.unitIds.includes(unitId)) return;

    for (const reward of bonusRewards.rewards) {
        if (reward.type !== "unit") continue;

        for (let i = 0; i < reward.amount; i++) {
            inventoryChanges.push(
                Inventory.AddUnit(reward.unitId, 1)
            );

            rewardUnits.push({
                unitId: reward.unitId,
                reason: "추가 보상"
            });
        }
    }
}

function GiveInitialRewards(settings) {
    const rewardUnits = [];
    const rewardResources = [];
    const inventoryChanges = [];

    for (const reward of settings.initialRewards?.units ?? []) {
        for (let i = 0; i < reward.amount; i++) {
            const unitId = ResolveRewardUnitId(reward);

            if (!unitId) continue;

            inventoryChanges.push(
                Inventory.AddUnit(unitId, 1)
            );

            rewardUnits.push({
                unitId,
                reason: reward.reason
            });

            GiveUnitBonusRewards(unitId, settings, inventoryChanges, rewardUnits);
        }
    }

    for (const [resourceId, amount] of Object.entries(settings.initialRewards?.resources ?? {})) {
        const count = AddResource(resourceId, amount)

        rewardResources.push({
            resourceId,
            amount,
            count
        });
    }

    InventoryUI.ApplyChanges(inventoryChanges);
    ResourceUI.ApplyChanges(rewardResources);

    return {
        units: rewardUnits,
        resources: rewardResources
    };
}

// ----------------------------------------
// Stage Evaluation
// ----------------------------------------

function EvaluateStage(stageId) {
    const settings = StageSettings.find(stage => stage.id === stageId);
    if (!settings) return { passed: false, bonusReward: null };

    const inventory = Inventory.GetAll();
    const passed = ConditionSystem.EvaluateCondition(settings.clearCondition, inventory);

    const bonusRewardSetting = settings.bonusReward;
    if (!bonusRewardSetting) return { passed, bonusReward: null };

    const bonusCondition = bonusRewardSetting.clearCondition;
    const bonusQualified = bonusCondition
        ? ConditionSystem.EvaluateCondition(bonusCondition, inventory)
        : false;

    let bonusReward = null;

    if (bonusQualified) {
        const rewardResources = [];

        for (const reward of bonusCondition.resources ?? []) {
            const count = AddResource(reward.resourceId, reward.amount);

            rewardResources.push({
                resourceId: reward.resourceId,
                amount: reward.amount,
                count
            });
        }

        ResourceUI.ApplyChanges(rewardResources);

        bonusReward = {
            qualified: true,
            resources: rewardResources
        };
    }

    return { passed, bonusReward };
}

// ----------------------------------------
// Timer
// ----------------------------------------

const timerElement = document.querySelector("[data-time]");

function FormatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}

function GetRemainingTime() {
    if (gameState !== GameStates.PREPARING || endsAt === null) {
        return 0;
    }

    return Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
}

function UpdateTimerDisplay() {
    if (!timerElement) return;

    timerElement.textContent = FormatTime(GetRemainingTime());
}

function StartTimerDisplay() {
    UpdateTimerDisplay();

    displayTimerId = setInterval(
        UpdateTimerDisplay,
        1000
    );
}

function ClearTimers() {
    if (timerId !== null) {
        clearTimeout(timerId);
        timerId = null;
    }

    if (displayTimerId !== null) {
        clearInterval(displayTimerId);
        displayTimerId = null;
    }

    startedAt = null;
    endsAt = null;
}

// ----------------------------------------
// Stage Lifecycle
// ----------------------------------------

const stageElement = document.querySelector("[data-stage]");

function SetStageId() {
    stageElement.textContent = currentStageId;
}

function GetNextStage() {
    const currentIndex = StageSettings.findIndex(
        stage => stage.id === currentStageId
    );

    if (currentIndex === -1) return null;

    return StageSettings[currentIndex + 1] ?? null;
}

function HandleStagePass() {
    const nextStage = GetNextStage();

    if (nextStage) {
        StartStage(nextStage.id);
        return;
    }

    // 모든 스테이지 완료
    AudioManager.PlayBGM("STAGE_FINISH");
    MessageUI.ShowSystemMessage(
        {
            text: "모든 스테이지를 클리어 했습니다. 고수 인정!!",
            color: "red",
            bold: true
        }
    )
}

function HandleStageFail() {
    DialogueUI.ShowConfirm({
        title: "스테이지 실패",
        message: "도전에 실패했습니다.\n처음부터 다시 도전하시겠습니까?",
        confirmText: "재도전",
        cancelText: "그만하기",

        onConfirm: () => {
            StartGame();
        }
    });
}

function StartStage(stageId) {
    const settings = StageSettings.find(
        stage => stage.id === stageId
    );

    if (!settings) {
        return false;
    }

    ClearTimers();
    MissionSystem.Reset(GameModes.STAGE);

    currentStageId = settings.id;
    stageResult = null;
    gameState = GameStates.PREPARING;

    const rewardResult = GiveInitialRewards(settings);

    InputController.RefreshActionMenu();

    SetStageId();
    MessageUI.ShowStageStart(settings, rewardResult);

    const duration = settings.duration[displayMode];

    startedAt = Date.now();
    endsAt = startedAt + duration * 1000;

    timerId = setTimeout(
        CompleteStage,
        duration * 1000
    );

    StartTimerDisplay();

    if (settings.bgm) {
        AudioManager.PlayBGM(settings.bgm);
    }

    return true;
}

function CompleteStage() {
    if (gameState !== GameStates.PREPARING) {
        return;
    }

    ClearTimers();

    stageResult = EvaluateStage(currentStageId);
    gameState = stageResult.passed
        ? GameStates.PASSED
        : GameStates.FAILED;

    endsAt = Date.now();
    UpdateTimerDisplay();

    if (stageResult.passed) {
        HandleStagePass();
    } else {
        HandleStageFail();
    }
}

// ----------------------------------------
// Game Lifecycle
// ----------------------------------------

function ResetGame() {
    ClearTimers();

    Inventory.ClearInventory();
    InventoryUI.Reset();

    ClearResources();
    ResourceUI.Reset();

    CommandUI.Clear();

    SelectionInfoUI.Clear();

    InfinityMaterialSystem.ResetAll();
    ExchangeSystem.ResetAll();
    MissionSystem.ResetAll();
    GachaSystem.Reset();

    gameState = GameStates.IDLE;
    currentStageId = null;
    stageResult = null;

    UpdateTimerDisplay();
    MessageUI.Reset();
}

// ----------------------------------------
// Public APIs
// ----------------------------------------

function StartGame(options = {}) {
    ({
        displayMode = "fixed"
    } = options);

    ResetGame();

    const firstStage = StageSettings[0];

    if (!firstStage) {
        return {
            success: false,
            reason: "NO_STAGE_SETTINGS"
        };
    }

    const started = StartStage(firstStage.id);

    if (!started) {
        return {
            success: false,
            reason: "STAGE_START_FAILED"
        };
    }

    return {
        success: true,
        stageId: currentStageId,
        duration: firstStage.duration
    };
}

function GetGameState() {
    return {
        state: gameState,
        currentStageId,
        startedAt,
        endsAt,
        remainingTime: GetRemainingTime(),
        result: stageResult
    };
}

const StageGameSystem = {
    StartGame,
    GetRemainingTime,
    GetGameState,
    CompleteStage
};

export default StageGameSystem;
