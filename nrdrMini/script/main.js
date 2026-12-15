import { GameModes } from "./data/GameData.js";
import InputController from "./ui/InputController.js";
import InventoryUI from "./ui/InventoryUI.js";
import CommandUI from "./ui/CommandUI.js";
import ResourceUI from "./ui/ResourceUI.js";
import TooltipUI from "./ui/TooltipUI.js";
import DialogueUI from "./ui/DialogueUI.js";
import SetupUI from "./ui/SetupUI.js";
import StageGameSystem from "./systems/StageGameSystem.js";
import QuizSystem from "./systems/QuizSystem.js";
import AudioManager from "./ui/AudioManager.js";
import AssetLoader from "./ui/AssetLoader.js";
import SelectionInfoUI from "./ui/SelectionInfoUI.js";

function InitializeStageSkipButton(mode) {
    const button = document.querySelector("#stage-skip-button");

    button.hidden = mode !== GameModes.STAGE;
}

function InitializeGame({ mode, unitOrders }) {
    // 화면 전환
    document.querySelector("#setup-screen").hidden = true;
    document.querySelector("#game-screen").hidden = false;

    // UI 초기화
    InventoryUI.Initialize();
    InventoryUI.SetUnitOrders(unitOrders);
    CommandUI.Initialize();
    ResourceUI.Initialize();
    TooltipUI.Initialize();
    DialogueUI.Initialize();
    SelectionInfoUI.Initialize();
    InputController.Initialize();
    InitializeStageSkipButton(mode);

    // 게임 시작
    switch (mode) {
        case GameModes.STAGE:
            StageGameSystem.StartGame();
            break;

        case GameModes.QUIZ:
            QuizSystem.StartGame();
            break;
    }
}

async function Main() {
    const skipStageButton = document.querySelector("#stage-skip-button");

    skipStageButton.addEventListener("click", () => {
        StageGameSystem.CompleteStage();
    });

    SetupUI.Initialize(InitializeGame);
    await Promise.all([
        AssetLoader.PreloadImages(),
        AudioManager.PreloadAudio()
    ]);

    SetupUI.ShowStartButton();
}

document.addEventListener("DOMContentLoaded", Main);

const GAME_WIDTH = 1280;
const GAME_HEIGHT = 900;

function ResizeGameScreen() {
    const screen = document.getElementById("game-screen");
    const setupScreen = document.getElementById("setup-screen");

    const scaleX = window.innerWidth / GAME_WIDTH;
    const scaleY = window.innerHeight / GAME_HEIGHT;

    const scale = Math.min(scaleX, scaleY);

    screen.style.transform = `scale(${scale})`;
    setupScreen.style.transform = `scale(${scale})`;
}

window.addEventListener("resize", ResizeGameScreen);

ResizeGameScreen();
