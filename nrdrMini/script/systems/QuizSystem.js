import { Units, UnitsByGrade, Grades, GradeTiers, QuizSettings, UnitTraits } from "../data/GameData.js";

import Inventory from "./Inventory.js";
import ResourceSystem from "./ResourceSystem.js";
import InfinityMaterialSystem from "./InfinityMaterialSystem.js";
import MissionSystem from "./MissionSystem.js";
import ExchangeSystem from "./ExchangeSystem.js";
import GachaSystem from "./GachaSystem.js";
import ScoreBoard from "./ScoreBoard.js";

import AudioManager from "../ui/AudioManager.js";
import InventoryUI from "../ui/InventoryUI.js";
import ResourceUI from "../ui/ResourceUI.js";
import MessageUI from "../ui/MessageUI.js";
import DialogueUI from "../ui/DialogueUI.js";
import CommandUI from "../ui/CommandUI.js";
import SelectionInfoUI from "../ui/SelectionInfoUI.js";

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
    "special_mechanaruto9999_tobi", "special_mechanaruto9999_perfect",
    "special_terumi", "special_nagato", "special_killera"
];

const ExcludedTargetSet = new Set(ExcludedTargetIds);

const HintTraitPriority = [
    UnitTraits.BOSS_DAMAGE,

    UnitTraits.ARMORSHRED_SHISUI,
    UnitTraits.ARMORSHRED_ITACHI,
    UnitTraits.ARMORSHRED_SASUKE,
    UnitTraits.ARMORSHRED_GARIPAKURA,
    UnitTraits.ARMORSHRED_KIBASHINO,
    UnitTraits.ARMORSHRED_RASA3RDA,
    UnitTraits.ARMORSHRED_HAKUGUREN,
    UnitTraits.ARMORSHRED_MUGEN,

    UnitTraits.STUN_AOE_MAIN,

    UnitTraits.SLOW_CONFUSION,
    UnitTraits.SLOW_BINDING,
    UnitTraits.SLOW_DULL,
    UnitTraits.SLOW_PARALYSIS,
    
    UnitTraits.BUFF,
    
    UnitTraits.STUN_AOE_SUB,

    UnitTraits.PHYSICAL_DAMAGE,
    UnitTraits.MAGIC_DAMAGE,

    UnitTraits.LINE_DAMAGE,
    UnitTraits.STUN_SINGLE
];

const TargetPool = TargetGrades
    .flatMap(grade => UnitsByGrade[grade] ?? [])
    .filter(unitId => !ExcludedTargetSet.has(unitId));

const TargetPoolLength = TargetPool.length;
const UniqueTier = GradeTiers[Grades.UNIQUE];

let quizState = QuizStates.IDLE;
let remainingHintTraits = [];

let currentTargetId = null;
let stageId = 0;
let score = 0;

let startedAt = null;
let endsAt = null;

let displayMode;
let timerId = null;
let hintTimerIds = [];
let displayTimerId = null;

const stageElement = document.querySelector("[data-stage]");

function SetStageId() {
    stageElement.textContent = stageId;
}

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

    hintTimerIds.forEach(id => clearTimeout(id));
    hintTimerIds = [];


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

function GetHighestPriorityTrait(traits) {
    return HintTraitPriority.find(trait =>
        traits.includes(trait)
    ) ?? null;
}

function GenerateHint() {
    if (remainingHintTraits.length === 0) {
        return null;
    }

    const trait = GetHighestPriorityTrait(remainingHintTraits);

    remainingHintTraits = remainingHintTraits.filter(
        candidate => candidate !== trait
    );

    let hint = "";

    switch (trait) {
        case UnitTraits.BOSS_DAMAGE:
            hint = "보스 딜러가 필요합니다!";
            break;

        case UnitTraits.ARMORSHRED_SHISUI:
        case UnitTraits.ARMORSHRED_ITACHI:
        case UnitTraits.ARMORSHRED_SASUKE:
        case UnitTraits.ARMORSHRED_GARIPAKURA:
        case UnitTraits.ARMORSHRED_KIBASHINO:
        case UnitTraits.ARMORSHRED_RASA3RDA:
        case UnitTraits.ARMORSHRED_HAKUGUREN:
        case UnitTraits.ARMORSHRED_MUGEN:
            hint = "방깍이 필요합니다!"
            break;
        
        case UnitTraits.STUN_AOE_MAIN:
            hint = "메인 스턴이 필요합니다!";
            break;

        case UnitTraits.SLOW_CONFUSION:
        case UnitTraits.SLOW_BINDING:
        case UnitTraits.SLOW_DULL:
        case UnitTraits.SLOW_PARALYSIS:
            hint = "이감이 필요합니다!"
            break; 
        
        case UnitTraits.BUFF:
            hint = "공벞이 필요합니다!";
            break;

        case UnitTraits.STUN_AOE_SUB:
            hint = "보조 스턴이 필요합니다!";
            break;

        case UnitTraits.PHYSICAL_DAMAGE:
            hint = "물딜이 필요합니다!";
            break;
        
        case UnitTraits.MAGIC_DAMAGE:
            hint = "마딜이 필요합니다!"
            break;

        case UnitTraits.LINE_DAMAGE:
            hint = "라인딜이 부족합니다!"
            break;

        case UnitTraits.STUN_SINGLE:
            hint = "단일스턴이 필요합니다!"
            break;

        default:
            hint = "곧 무한 츠쿠요미가 다가옵니다!!!"
            break;
    }

    return hint
}

function ShowHint() {
    if (quizState !== QuizStates.PLAYING) return;

    const hint = GenerateHint(currentTargetId);

    if (hint) {
        MessageUI.ShowImportantMessage([
            [
                {
                    type: "text",
                    text: hint,
                    color: "red"
                },
            ]
        ]);
        AudioManager.Play("WARNING");
    }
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

function DecomposeToUnique(unitId, count, uniqueUnits, lowerUnits, resourceNeeds) {
    const unit = Units[unitId];

    if (unit.grade === Grades.UNIQUE) {
        for (let i = 0; i < count; i++) {
            uniqueUnits.push(unitId);
        }

        return;
    }

    const unitTier = GradeTiers[unit.grade];

    if (unitTier !== undefined && unitTier < UniqueTier) {
        DecomposeToLowest(unitId, count, lowerUnits);
        return;
    }

    if (unit.resourceNeed) {
        for (const [resourceId, amount] of Object.entries(unit.resourceNeed)) {
            resourceNeeds[resourceId] = (resourceNeeds[resourceId] ?? 0) + amount * count;
        }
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
    const resourceChanges = [];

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

    for (const [resourceId, amount] of Object.entries(quizMaterials.resourceNeeds)) {
        resourceChanges.push({
            resourceId,
            amount,
            count: ResourceSystem.AddResource(resourceId, amount)
        });
    }

    InventoryUI.ApplyChanges(inventoryChanges);
    ResourceUI.ApplyChanges(resourceChanges);
}

function GenerateQuizMaterials() {
    const targetId = PickRandomTarget();
    if (!targetId) return null;

    const uniqueUnits = [];
    const lowerUnits = [];
    const resourceNeeds = {};

    DecomposeToUnique(targetId, 1, uniqueUnits, lowerUnits, resourceNeeds);

    const uniqueKeepCount = GetUniqueKeepCount();

    const { keptUnits, remainingUnits } = PickRandomUniqueUnits(uniqueUnits, uniqueKeepCount);

    for (const unitId of remainingUnits) {
        DecomposeToLowest(unitId, 1, lowerUnits);
    }

    return {
        targetId,
        keptUnits,
        lowerUnits,
        resourceNeeds
    };
}

function EndGame() {
    ClearTimers();
    UpdateTimerDisplay();

    quizState = QuizStates.FINISHED;
    currentTargetId = null;

    AudioManager.StopBGM();
}

function FailGame() {
    EndGame();

    MessageUI.ShowSystemMessage(`퀴즈 종료! 최종 점수: ${score}점`);
    AudioManager.Play("TSUKUYOMI");

    DialogueUI.ShowConfirm({
        title: "퀴즈 종료",
        message: "퀴즈 게임 도전에 실패했습니다.\n처음부터 다시 도전하시겠습니까?",
        confirmText: "재도전",
        cancelText: "그만하기",

        onConfirm: () => {
            StartGame();
        }
    });
}

function HandleQuizTimeout() {
    if (quizState !== QuizStates.PLAYING) return;

    MessageUI.ShowResult({
        type: "QUIZ",
        currentTargetId
    });

    FailGame();
}

async function WinGame() {
    EndGame();

    MessageUI.ShowSystemMessage(`축하합니다! 모든 퀴즈를 완료했습니다! 최종 점수: ${score}점`);
    AudioManager.Play("STAGE_FINISH");

    
    DialogueUI.ShowScoreSubmit({
        title: "퀴즈 종료",
        message: "퀴즈 게임 도전에 성공했습니다!! 점수판에 기록을 남겨주세요.",
        score,
        confirmText: "등록",
        cancelText: "종료",
        onConfirm: async (playerName) => {
            try {
                await ScoreBoard.SubmitScore(playerName, score);
            } catch (error) {
                console.error("QuizSystem: Score submission failed.", error);

                MessageUI.ShowSystemMessage(
                    "점수 등록에 실패했습니다. 다시 시도해 주세요."
                );

                return true;
            }

            try {
                const rankings = await ScoreBoard.GetTopScores(10);

                DialogueUI.ShowRanking({
                    title: "퀴즈 랭킹",
                    message: "점수가 성공적으로 등록되었습니다.",
                    rankings
                });

                return false;
            } catch (error) {
                console.error("QuizSystem: Ranking retrieval failed.", error);

                DialogueUI.ShowRanking({
                    title: "점수 등록 완료",
                    message: "점수는 등록되었지만 랭킹을 불러오지 못했습니다.",
                    rankings: []
                });

                return false;
            }
        },
        onCancel: () => {
            
        }
    });
}

function CalculateEarnedScore(remainingTime) {
    const { base, intervals } = QuizSettings.score;

    let score = base;
    let elapsedTime = intervals.reduce(
        (total, interval) => total + interval.duration,
        0
    ) - remainingTime;

    for (const interval of intervals) {
        const elapsedInInterval = Math.min(
            Math.max(elapsedTime, 0),
            interval.duration
        );

        const remainingInInterval =
            interval.duration - elapsedInInterval;

        score += remainingInInterval * interval.weight;
        elapsedTime -= interval.duration;
    }

    return Math.round(score);
}

function HandleQuizPass() {
    const remainingTime = GetRemainingTime();

    ClearTimers();

    const earnedScore = CalculateEarnedScore(remainingTime);
    score += earnedScore;

    MessageUI.ShowSystemMessage(
        `정답! ${earnedScore}점 획득! 현재 점수: ${score}점`
    );

    if (stageId >= QuizSettings.stageCount) {
        WinGame();
        return;
    }

    StartQuiz();
}

function StartTimer() {
    ClearTimers();

    const duration = QuizSettings.duration[displayMode];

    startedAt = Date.now();
    endsAt = startedAt + duration * 1000;
    
    timerId = setTimeout(HandleQuizTimeout, duration * 1000);
    hintTimerIds = [
        setTimeout(ShowHint, 30 * 1000),
        setTimeout(ShowHint, 60 * 1000)
    ];

    StartTimerDisplay();
}

function ResetStage() {
    ClearTimers();

    Inventory.ClearInventory();
    InventoryUI.Reset();

    ResourceSystem.ClearResources();
    ResourceUI.Reset();

    CommandUI.Clear();

    SelectionInfoUI.Clear();

    InfinityMaterialSystem.ResetAll();
    ExchangeSystem.ResetAll();
    MissionSystem.ResetAll();
    GachaSystem.Reset();

    currentTargetId = null;
    remainingHintTraits = [];
    
    UpdateTimerDisplay();
}

function StartQuiz() {
    if (quizState !== QuizStates.PLAYING) return;

    ResetStage();
    stageId++;
    SetStageId();

    const quizMaterials = GenerateQuizMaterials();

    if (!quizMaterials) {
        FinishGame();
        return;
    }

    currentTargetId = quizMaterials.targetId;
    remainingHintTraits = [
        ...Units[currentTargetId].traits
    ];

    GiveQuizMaterials(quizMaterials);

    StartTimer();
}

function StartGame(options = {}) {
    ({
        displayMode = "fixed"
    } = options);

    MessageUI.Reset();

    quizState = QuizStates.PLAYING;
    score = 0;
    stageId = 0;
    
    StartQuiz();

    MessageUI.ShowSystemMessage({
        text: "퀴즈게임을 시작합니다! 주어진 재료로 정답을 맞추세요!",
        color: "red"
    })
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