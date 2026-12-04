import { GradeTiers, Units, UnitsByGrade, StageSettings } from "../data/GameData.js";
import Inventory from "./Inventory.js";
import { AddResource, ClearResources } from "./ResourceSystem.js";
import { ClearPurchaseHistory } from "./ShopSystem.js";

import InventoryUI from "../ui/InventoryUI.js";
import ResourceUI from "../ui/ResourceUI.js";
import MessageUI from "../ui/MessageUI.js";
import DialogueUI from "../ui/DialogueUI.js";
import CommandUI from "../ui/CommandUI.js";
import AudioManager from "../ui/AudioManager.js";
import SelectionInfoUI from "../ui/SelectionInfoUI.js";

const GameStates = {
  IDLE: "idle",
  PREPARING: "preparing",
  PASSED: "passed",
  FAILED: "failed"
};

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

function CountUnitsAtLeastGrade(inventory, minGrade) {
  const minTier = GradeTiers[minGrade];
  let count = 0;

  for (const [unitId, amount] of Object.entries(inventory)) {
    const grade = Units[unitId].grade;
    const tier = GradeTiers[grade];

    if (tier !== undefined && tier >= minTier) {
      count += amount;
    }
  }

  return count;
}

function EvaluateGradeCondition(condition, inventory) {
  return CountUnitsAtLeastGrade(inventory, condition.minGrade) >= condition.requiredCount;
}

function EvaluateClearCondition(condition, inventory) {
  if (condition.any) {
    return condition.any.some(
      subCondition =>
        EvaluateGradeCondition(subCondition, inventory)
    );
  }

  if (condition.all) {
    return condition.all.every(
      subCondition =>
        EvaluateGradeCondition(subCondition, inventory)
    );
  }

  return EvaluateGradeCondition(condition, inventory);
}

function AddRandomUnit(grade) {
  const pool = UnitsByGrade[grade];

  if (!pool || pool.length === 0) {
    return null;
  }

  const unitId = PickRandom(pool);

  Inventory.AddUnit(unitId, 1);
  InventoryUI.UpdateUnitCount(unitId, 1);

  return unitId;
}

// ----------------------------------------
// Initial Rewards
// ----------------------------------------

function GiveInitialRewards(settings) {
  const rewardUnits = [];
  const rewardResources = [];

  // Give units
  for (const reward of settings.initialRewards?.units ?? []) {
    if (reward.type !== "random") {
      continue;
    }

    for (let i = 0; i < reward.amount; i++) {
      const unitId = AddRandomUnit(reward.grade);

      if (!unitId) {
        continue;
      }

      rewardUnits.push({
        unitId,
        reason: reward.reason
      });
    }
  }

  // Give resources
  for (const [resourceId, amount] of Object.entries(settings.initialRewards?.resources ?? {})) {
    const count = AddResource(resourceId, amount)

    rewardResources.push({
      resourceId,
      amount,
      count
    });
  }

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
    const passed = EvaluateClearCondition(settings.clearCondition, inventory);

    const bonusCondition = settings.bonusReward;
    const bonusQualified = bonusCondition
        ? EvaluateGradeCondition(bonusCondition, inventory)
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

function UpdateTimerDisplay() {
  if (!timerElement) {
    return;
  }

  timerElement.textContent = FormatTime(
    GetRemainingTime()
  );
}

function StartTimerDisplay() {
  UpdateTimerDisplay();

  displayTimerId = setInterval(
    UpdateTimerDisplay,
    1000
  );
}

function ClearStageTimers() {
  if (timerId !== null) {
    clearTimeout(timerId);
    timerId = null;
  }

  if (displayTimerId !== null) {
    clearInterval(displayTimerId);
    displayTimerId = null;
  }
}

// ----------------------------------------
// Stage Lifecycle
// ----------------------------------------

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

  ClearStageTimers();

  currentStageId = settings.id;
  stageResult = null;
  gameState = GameStates.PREPARING;

  // Give initial rewards
  const rewardResult = GiveInitialRewards(settings);

  // Display stage start message
  MessageUI.ShowStageStart(settings, rewardResult);

  // Start timer
  startedAt = Date.now();
  endsAt = startedAt + settings.duration * 1000;

  timerId = setTimeout(
    CompleteStage,
    settings.duration * 1000
  );

  StartTimerDisplay();

  if (settings.bgm) {
    AudioManager.Play(settings.bgm);
  }

  return true;
}

function CompleteStage() {
  if (gameState !== GameStates.PREPARING) {
    return;
  }

  ClearStageTimers();

  stageResult = EvaluateStage(currentStageId);
  gameState = stageResult.passed
    ? GameStates.PASSED
    : GameStates.FAILED;

  endsAt = Date.now();
  UpdateTimerDisplay();

  if (stageResult.passed) {
    HandleStagePass();
  }else {
    HandleStageFail();
  }
}

// ----------------------------------------
// Game Lifecycle
// ----------------------------------------

function ResetGame() {
  ClearStageTimers();

  Inventory.ClearInventory();
  InventoryUI.Reset();

  ClearResources();
  ResourceUI.Reset();

  CommandUI.Clear();

  SelectionInfoUI.Clear();

  ClearPurchaseHistory();

  gameState = GameStates.IDLE;
  currentStageId = null;
  startedAt = null;
  endsAt = null;
  stageResult = null;

  UpdateTimerDisplay();
  MessageUI.Reset();
}

// ----------------------------------------
// Public APIs
// ----------------------------------------

function StartGame() {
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

function GetRemainingTime() {
  if (gameState !== GameStates.PREPARING || endsAt === null) {
    return 0;
  }

  return Math.max(
    0,
    Math.ceil((endsAt - Date.now()) / 1000)
  );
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

const GameFlowSystem = {
  StartGame,
  GetRemainingTime,
  GetGameState
};

export default GameFlowSystem;
