import { GameModes } from "./data/GameData.js";
import StageGameSystem from "./systems/StageGameSystem.js";
import QuizSystem from "./systems/QuizSystem.js";
import ScoreBoard from "./systems/ScoreBoard.js";
import AssetLoader from "./systems/AssetLoader.js";
import AudioManager from "./ui/AudioManager.js";
import InputController from "./ui/InputController.js";
import InventoryUI from "./ui/InventoryUI.js";
import CommandUI from "./ui/CommandUI.js";
import ResourceUI from "./ui/ResourceUI.js";
import TooltipUI from "./ui/TooltipUI.js";
import MessageUI from "./ui/MessageUI.js";
import DialogueUI from "./ui/DialogueUI.js";
import SetupUI from "./ui/SetupUI.js";
import SelectionInfoUI from "./ui/SelectionInfoUI.js";
import CommandExecutor from "./ui/CommandExecutor.js";
import ScreenVFX from "./ui/ScreenVFX/ScreenVFX.js";

function InitializeStageSkipButton(mode) {
    const button = document.querySelector("#stage-skip-button");

    button.hidden = mode !== GameModes.STAGE;
}

function InitializeGameUI(gameMode) {
    if (gameMode === GameModes.QUIZ) {
        document.querySelectorAll(".stage-only").forEach(element => {
            element.hidden = true;
        });
    }
}

async function InitializeGame(gameSettings, platformConfig) {
    const { mode, unitOrders } = gameSettings;

    InventoryUI.Initialize(platformConfig);
    InventoryUI.SetUnitOrders(unitOrders);
    CommandUI.Initialize(platformConfig);
    ResourceUI.Initialize();
    TooltipUI.Initialize();
    ScreenVFX.Initialize();
    MessageUI.Initialize(platformConfig);
    SelectionInfoUI.Initialize();
    InputController.Initialize(platformConfig);
    CommandExecutor.Initialize(mode);
    InitializeStageSkipButton(mode);
    InitializeGameUI(mode);
    await AudioManager.ResumeAudioContext();

    document.querySelector("#setup-screen").hidden = true;
    document.querySelector("#game-screen").hidden = false;

    ScreenVFX.Resize();
    

    switch (mode) {
        case GameModes.STAGE:
            StageGameSystem.StartGame(platformConfig);
            break;

        case GameModes.QUIZ:
            QuizSystem.StartGame(platformConfig);
            break;
    }

    document.querySelector("#restart-button").addEventListener("pointerup", () => {
        DialogueUI.ShowConfirm({
            title: "초기화",
            message: "초기 화면으로 돌아가시겠습니까?",
            confirmText: "처음으로",
            cancelText: "취소",

            onConfirm: () => {
                window.location.replace("./index.html");
            }
        });
    });
}

export async function Main(platformConfig) {
    DialogueUI.Initialize();

    const skipStageButton = document.querySelector("#stage-skip-button");
    const showRankButton = document.querySelector("#setup-show-rank");

    skipStageButton.addEventListener("click", () => {
        StageGameSystem.CompleteStage();
    });

    showRankButton.addEventListener("click", async () => {
        try {
            const rankings = await ScoreBoard.GetTopScores(10);

            DialogueUI.ShowRanking({
                title: "퀴즈 랭킹",
                message: "퀴즈 게임 랭킹입니다.",
                rankings
            });
        } catch (error) {
            console.error("QuizSystem: Ranking retrieval failed.", error);

            DialogueUI.ShowRanking({
                title: "퀴즈 랭킹",
                message: "랭킹을 불러오지 못했습니다.",
                rankings: []
            });
        }
    })

    SetupUI.Initialize((gameSettings) => {
        InitializeGame(gameSettings, platformConfig);
    });

    const total = AssetLoader.GetImageCount() + AssetLoader.GetVideoCount() + AudioManager.GetAudioCount();
    let completed = 0;

    const HandleProgress = () => {
        completed++;
        SetupUI.UpdateProgress(completed/total);
    }

    await Promise.all([
        AssetLoader.PreloadImages(HandleProgress),
        AssetLoader.PreloadVideos(HandleProgress),
        AudioManager.PreloadAudio(HandleProgress)
    ]);

    SetupUI.ShowStartButton();
}