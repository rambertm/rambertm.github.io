import { Units, UnitsByGrade, Grades, GradeTiers, QuizSettings } from "../data/GameData.js";

import Inventory from "./Inventory.js";
import { AddResource, ClearResources } from "./ResourceSystem.js";
import ShopSystem from "./InfinityMaterialSystem.js";

import InventoryUI from "../ui/InventoryUI.js";
import ResourceUI from "../ui/ResourceUI.js";
import MessageUI from "../ui/MessageUI.js";
import DialogueUI from "../ui/DialogueUI.js";
import CommandUI from "../ui/CommandUI.js";
import AudioManager from "../ui/AudioManager.js";
import SelectionInfoUI from "../ui/SelectionInfoUI.js";
import MissionSystem from "./MissionSystem.js";
import ExchangeSystem from "./ExchangeSystem.js";
import GachaSystem from "./GachaSystem.js";

const QuizStates = {
    IDLE: "idle",
    PLAYING: "playing",
    FINISHED: "finished",
};

const TargetGrades = [
        Grades.ELITE,
        Grades.EPIC,
        Grades.SPECIAL,
        Grades.IMMORTAL,
        Grades.LIMIT,
    ];

const ExcludedTargetIds = [
    "special_mechanaruto9999", "special_mechanaruto9999_neji", "special_mechanaruto9999_sixtails",
    "special_mechanaruto9999_tobi", "special_mechanaruto9999_perfect"
];

const ExcludedTargetSet = new Set(ExcludedTargetIds);

const TargetPool = TargetGrades
    .flatMap(grade => UnitsByGrade[grade] ?? [])
    .filter(unitId => !ExcludedTargetSet.has(unitId));

const TargetPoolLength = TargetPool.length;

let quizState = QuizStates.IDLE;

let currentTargetId = null;
let score = 0;

let startedAt = null;
let endsAt = null;

let timerId = null;
let displayTimerId = null;

function GetUniqueKeepCount() {
    // 추후 점수에 따라 난이도를 조절
    return QuizSettings.uniqueKeepCount;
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
    if (quizState !== QuizStates.PLAYING || endsAt === null) {
        return 0;
    }

    return Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
}

function UpdateTimerDisplay() {
    if (!timerElement) return;

    timerElement.textContent = FormatTime(GetRemainingTime());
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

function StartTimerDisplay() {
    UpdateTimerDisplay();

    displayTimerId = setInterval(
        UpdateTimerDisplay,
        1000
    );
}

function PickRandomTarget() {
    const randomIndex = Math.floor(Math.random() * TargetPoolLength);

    return TargetPool[randomIndex];
}

function PickRandomUniqueUnits(uniqueUnits, keepCount) {
    const shuffledUnits = [...uniqueUnits];

    // Fisher-Yates shuffle
    for (let i = shuffledUnits.length - 1; i > 0; i--) {
        const randomIndex = Math.floor(Math.random() * (i + 1));

        [shuffledUnits[i], shuffledUnits[randomIndex]] =
            [shuffledUnits[randomIndex], shuffledUnits[i]];
    }

    return {
        keptUnits: shuffledUnits.slice(0, keepCount),
        remainingUnits: shuffledUnits.slice(keepCount),
    };
}

function AddLowerUnit(lowerUnits, unitId, count) {
    const existingUnit = lowerUnits.find(
        unit => unit.id === unitId
    );

    if (existingUnit) {
        existingUnit.count += count;
    } else {
        lowerUnits.push({
            id: unitId,
            count,
        });
    }
}

function DecomposeToUnique(unitId, count, uniqueUnits, lowerUnits) {
    const unit = Units[unitId];

    if (unit.grade === Grades.UNIQUE) {
        for (let i = 0; i < count; i++) {
            uniqueUnits.push(unitId);
        }

        return;
    }

    const unitTier = GradeTiers[unit.grade];
    const uniqueTier = GradeTiers[Grades.UNIQUE];

    if (unitTier !== undefined && unitTier < uniqueTier) {
        DecomposeToLowest(unitId, count, lowerUnits);
        return;
    }

    if (!unit.recipe) {
        throw new Error(`Cannot decompose unit: ${unitId}`);
    }

    for (const [materialId, materialCount] of Object.entries(unit.recipe)) {
        DecomposeToUnique(materialId, materialCount * count, uniqueUnits, lowerUnits);
    }
}

function DecomposeToLowest(unitId, count, lowerUnits) {
    const unit = Units[unitId];

    const magicTier = GradeTiers[Grades.MAGIC];
    const unitTier = GradeTiers[unit.grade];

    if (unitTier <= magicTier) {
        AddLowerUnit(lowerUnits, unitId, count);
        return;
    }

    if (!unit.recipe) {
        throw new Error(`Cannot decompose unit: ${unitId}`);
    }

    for (const [materialId, materialCount] of Object.entries(unit.recipe)) {
        DecomposeToLowest(materialId, materialCount * count, lowerUnits);
    }
}

function GiveQuizMaterials(quizMaterials) {
    const inventoryChanges = [];

    for (const unitId of quizMaterials.keptUnits) {
        inventoryChanges.push(
            Inventory.AddUnit(unitId, 1)
        );
    }

    for (const unit of quizMaterials.lowerUnits) {
        inventoryChanges.push(
            Inventory.AddUnit(unit.id, unit.count)
        );
    }

    InventoryUI.ApplyChanges(inventoryChanges);
}

function GenerateQuizMaterials() {
    const targetId = PickRandomTarget();
    if (!targetId) return null;

    const uniqueUnits = [];
    const lowerUnits = [];

    // 1. 대상 유닛을 UNIQUE 등급까지 분해한다.
    DecomposeToUnique(targetId, 1, uniqueUnits, lowerUnits);

    // 2. UNIQUE 중 일부를 랜덤으로 남긴다.
    const uniqueKeepCount = GetUniqueKeepCount();

    const { keptUnits, remainingUnits } = PickRandomUniqueUnits(uniqueUnits, uniqueKeepCount);

    // 3. 남은 UNIQUE를 MAGIC/NORMAL까지 분해한다.
    for (const unitId of remainingUnits) {
        DecomposeToLowest(unitId, 1, lowerUnits);
    }

    return {
        targetId,
        keptUnits,
        lowerUnits,
    };
}

function FinishGame() {
    ClearTimers();
    UpdateTimerDisplay();

    quizState = QuizStates.FINISHED;

    currentTargetId = null;

    MessageUI.ShowSystemMessage(`퀴즈 종료! 최종 점수: ${score}점`);
}

function HandleQuizTimeout() {
    if (quizState !== QuizStates.PLAYING) return;

    FinishGame();
}

function StartTimer() {
    ClearTimers();

    const duration = QuizSettings.duration;

    startedAt = Date.now();
    endsAt = startedAt + duration * 1000;

    timerId = setTimeout(HandleQuizTimeout, duration * 1000);

    StartTimerDisplay();
}

function HandleQuizPass() {
    const remainingTime = GetRemainingTime();

    ClearTimers();

    const earnedScore = QuizSettings.duration + remainingTime;
    score += earnedScore;

    MessageUI.ShowSystemMessage(
        `정답! ${earnedScore}점 획득! 현재 점수: ${score}점`
    );

    StartQuiz();
}

function HandleQuizFail() {
    const unit = Units[currentTargetId];
    MessageUI.ShowSystemMessage(`에구구~ 정답은 바로~ ${unit.name} !!!`);
    FinishGame();
}

function ResetStage() {
    ClearTimers();

    Inventory.ClearInventory();
    InventoryUI.Reset();

    ClearResources();
    ResourceUI.Reset();

    CommandUI.Clear();

    SelectionInfoUI.Clear();

    ShopSystem.ClearPurchaseHistory();
    ExchangeSystem.Reset();
    MissionSystem.ResetAll();
    GachaSystem.Reset();

    currentTargetId = null;
    
    UpdateTimerDisplay();
}

function StartQuiz() {
    if (quizState !== QuizStates.PLAYING) return;

    ResetStage();

    const quizMaterials = GenerateQuizMaterials();

    if (!quizMaterials) {
        FinishGame();
        return;
    }

    currentTargetId = quizMaterials.targetId;

    GiveQuizMaterials(quizMaterials);

    StartTimer();
}

function StartGame() {
    quizState = QuizStates.PLAYING;
    score = 0;

    StartQuiz();
    AudioManager.PlayBGM("BGM_1");
}

function HandleExecutionResult(result) {
    if (quizState !== QuizStates.PLAYING) return;
    if (result.type !== "CRAFT") return;
    if (result.targetId !== currentTargetId) return;

    HandleQuizPass();
}

const QuizSystem = {
    StartGame,
    HandleExecutionResult
};

export default QuizSystem;