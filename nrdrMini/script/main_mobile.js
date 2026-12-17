import { GameModes } from "./data/GameData.js";
import SetupUI from "./ui/SetupUI.js";
import InputController from "./ui/InputController.js";
import InventoryUI from "./ui/InventoryUI.js";
import CommandUI from "./ui/CommandUI.js";
import ResourceUI from "./ui/ResourceUI.js";
import TooltipUI from "./ui/TooltipUI.js";
import DialogueUI from "./ui/DialogueUI.js";
import MessageUI from "./ui/MessageUI.js";
import SelectionInfoUI from "./ui/SelectionInfoUI.js";
import StageGameSystem from "./systems/StageGameSystem.js";
import QuizSystem from "./systems/QuizSystem.js";
import AudioManager from "./ui/AudioManager.js";
import AssetLoader from "./ui/AssetLoader.js";

function InitializeStageSkipButton(mode) {
    const button = document.querySelector("#stage-skip-button");

    button.hidden = mode !== GameModes.STAGE;
}

function InitializeGame({ mode, unitOrders }) {
    // 화면 전환
    document.querySelector("#setup-screen").hidden = true;
    document.querySelector("#game-screen").hidden = false;

    // UI 초기화
    InventoryUI.Initialize({
        maxStackImages: 3
    });
    InventoryUI.SetUnitOrders(unitOrders);
    CommandUI.Initialize({
        displayMode: "popup",
        interactionMode: "select-execute"
    });
    ResourceUI.Initialize();
    TooltipUI.Initialize();
    DialogueUI.Initialize();
    MessageUI.Initialize({
        displayMode: "popup"
    });
    SelectionInfoUI.Initialize();
    InitializeStageSkipButton(mode);
    InputController.Initialize({
        interactionMode: "select-execute"
    });
    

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