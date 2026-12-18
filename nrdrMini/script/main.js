import { GameModes } from "./data/GameData.js";
import InputController from "./ui/InputController.js";
import InventoryUI from "./ui/InventoryUI.js";
import CommandUI from "./ui/CommandUI.js";
import ResourceUI from "./ui/ResourceUI.js";
import TooltipUI from "./ui/TooltipUI.js";
import MessageUI from "./ui/MessageUI.js";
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

function InitializeGame(gameSettings, platformConfig) {
    const { mode, unitOrders } = gameSettings;

    // 화면 전환
    document.querySelector("#setup-screen").hidden = true;
    document.querySelector("#game-screen").hidden = false;

    // UI 초기화
    InventoryUI.Initialize(platformConfig);
    InventoryUI.SetUnitOrders(unitOrders);
    CommandUI.Initialize(platformConfig);
    ResourceUI.Initialize();
    TooltipUI.Initialize();
    DialogueUI.Initialize();
    MessageUI.Initialize(platformConfig);
    SelectionInfoUI.Initialize();
    InputController.Initialize(platformConfig);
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

export async function Main(platformConfig) {
    const skipStageButton = document.querySelector("#stage-skip-button");

    skipStageButton.addEventListener("click", () => {
        StageGameSystem.CompleteStage();
    });

    SetupUI.Initialize((gameSettings) => {
        InitializeGame(gameSettings, platformConfig);
    });
    await Promise.all([
        AssetLoader.PreloadImages(),
        AudioManager.PreloadAudio()
    ]);

    SetupUI.ShowStartButton();
}