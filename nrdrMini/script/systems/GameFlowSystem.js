import { Grades, GradeTiers, Units, UnitsByGrade, Resources, StageSettings } from "../data/GameData.js";
import Inventory from "./Inventory.js";
import { AddResource, ClearResources } from "./ResourceSystem.js";
import { ClearPurchaseHistory } from "./ShopSystem.js";
import InventoryUI from "../ui/InventoryUI.js";
import ResourceUI from "../ui/ResourceUI.js";


export const GameStates = {
  IDLE: "idle",
  PREPARING: "preparing",
  PASSED: "passed",
  FAILED: "failed"
};

const INITIAL_PODKUN = 49;
const INITIAL_LUMBER = 15;
const INITIAL_GOLD = 100;
const FIRST_STAGE_ID = 1;

let gameState = GameStates.IDLE;
let currentStageId = null;
let startedAt = null;
let endsAt = null;
let timerId = null;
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
  return CountUnitsAtLeastGrade(
    inventory,
    condition.minGrade
  ) >= condition.requiredCount;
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

function AddRandomUniqueUnit() {
  const uniquePool = UnitsByGrade[Grades.UNIQUE];
  const uniqueId = PickRandom(uniquePool);

  Inventory.AddUnit(uniqueId, 1);
  InventoryUI.UpdateUnitCount(uniqueId, 1);
}

function ClearTimeout(timerId) {
  console.log("clearing timer...")
  const audio = new Audio("./sounds/infinite_tsukuyomi.mp3");
    audio.play();
}
// ----------------------------------------
// Stage Evaluation
// ----------------------------------------

function EvaluateStage(stageId) {
  const settings = StageSettings[stageId];
  const inventory = Inventory.GetAll();

  const passed = EvaluateClearCondition(
    settings.clearCondition,
    inventory
  );

  const bonusCondition = settings.bonusReward;
  const bonusQualified = EvaluateGradeCondition(bonusCondition, inventory);

  let bonusReward = null;

  if (bonusQualified) {
    AddResource(bonusCondition.resourceId, bonusCondition.amount);

    bonusReward = {
      resourceId: bonusCondition.resourceId,
      amount: bonusCondition.amount
    };
  }

  return {
    passed,
    bonusReward
  };
}


// ----------------------------------------
// Stage Lifecycle
// ----------------------------------------

function CompleteStage() {
  if (gameState !== GameStates.PREPARING) {
    return;
  }

  ClearTimeout(timerId);
  timerId = null;

  const result = EvaluateStage(currentStageId);

  stageResult = result;
  gameState = result.passed
    ? GameStates.PASSED
    : GameStates.FAILED;

  endsAt = Date.now();
}


// ----------------------------------------
// Public APIs
// ----------------------------------------

export function StartGame() {
  if (timerId !== null) {
    ClearTimeout(timerId);
    timerId = null;
  }

  // Reset previous game
  Inventory.ClearInventory();
  ClearResources();
  ClearPurchaseHistory();

  // Give initial resources
  AddResource(Resources.PODKUN, INITIAL_PODKUN);
  AddResource(Resources.LUMBER, INITIAL_LUMBER);
  AddResource(Resources.GOLD, INITIAL_GOLD);
  ResourceUI.ApplyChanges([
     {
        resourceId: Resources.PODKUN,
        amount: INITIAL_PODKUN,
        count: INITIAL_PODKUN
      },
      {
        resourceId: Resources.LUMBER,
        amount: INITIAL_LUMBER,
        count: INITIAL_LUMBER
      },
      {
        resourceId: Resources.GOLD,
        amount: INITIAL_GOLD,
        count: INITIAL_GOLD
      }
  ]);

  // Give two random Unique unit
  AddRandomUniqueUnit()
  AddRandomUniqueUnit()

  // Start first stage
  currentStageId = FIRST_STAGE_ID;

  const settings = StageSettings[currentStageId];

  startedAt = Date.now();
  endsAt = startedAt + settings.duration * 1000;

  stageResult = null;
  gameState = GameStates.PREPARING;

  timerId = setTimeout(
    CompleteStage,
    settings.duration * 1000
  );

  return {
    success: true,
    stageId: currentStageId,
    duration: settings.duration
  };
}

export function GetRemainingTime() {
  if (gameState !== GameStates.PREPARING) {
    return 0;
  }

  return Math.max(
    0,
    Math.ceil((endsAt - Date.now()) / 1000)
  );
}

export function GetGameState() {
  return {
    state: gameState,
    currentStageId,
    startedAt,
    endsAt,
    remainingTime: GetRemainingTime(),
    result: stageResult
  };
}
