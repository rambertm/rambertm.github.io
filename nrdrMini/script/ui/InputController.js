import { Grades, Units, ActionMenus, CommandMenus } from "../data/GameData.js";
import CommandExecutor from "./CommandExecutor.js";
import Inventory from "../systems/Inventory.js";
import CommandUI from "./CommandUI.js";
import InventoryUI from "./InventoryUI.js";
import ResourceUI from "./ResourceUI.js";
import MessageUI from "./MessageUI.js";
import AudioManager from "./AudioManager.js";
import SelectionInfoUI from "./SelectionInfoUI.js";
import QuizSystem from "../systems/QuizSystem.js";

const SELL_SHORTCUTS = {
    [Grades.NORMAL]: "f",
    [Grades.MAGIC]: "f",
    [Grades.RARE]: "f",
    [Grades.UNIQUE]: "u",
    [Grades.SPECIAL_UNIQUE]: "u"
};

const GLOBAL_INPUT_LOCK_DURATION = 80;
let lastInputTime = -Infinity;

let selectedUnitId = null;
let mainInventory, sideInventory, actionPanel, commandPanel, messageInput, messageInputField;


// --------------------------------------------------
// Internal Helper
// --------------------------------------------------

function PlayPressEffect(element) {
    if (!element) return;

    element.classList.remove("button-press");

    void element.offsetWidth;

    element.classList.add("button-press");
}

function CanProcessInput() {
    const currentTime = performance.now();

    if (currentTime - lastInputTime < GLOBAL_INPUT_LOCK_DURATION) {
        return false;
    }

    lastInputTime = currentTime;
    return true;
}

// --------------------------------------------------
// Selection
// --------------------------------------------------

function ClearSelection() {
    selectedUnitId = null;
    CommandUI.Clear();
    SelectionInfoUI.Clear();
}

function RefreshSelection() {
    if (!selectedUnitId) return;

    if (Inventory.GetCount(selectedUnitId) <= 0) {
        ClearSelection();
    }
}

// --------------------------------------------------
// Command creation
// --------------------------------------------------

function CreateSellCommand(unitId) {
    const grade = Units[unitId].grade;
    const shortcut = SELL_SHORTCUTS[grade];

    if (!shortcut) return null;

    const settings = CommandMenus.sell;

    const descriptionKey = [Grades.NORMAL, Grades.MAGIC, Grades.RARE].includes(grade) ? "normalMagic" : "unique";

    return {
        id: `sell_${unitId}`,
        action: "sell",
        targetId: unitId,
        icon: settings.icon,
        label: settings.label,
        shortcut,
        tooltipTitle: settings.tooltipTitle[descriptionKey],
        tooltipDescription: settings.tooltipDescription[descriptionKey]
    };
}

function CreateUncraftCommand(unitId) {
    const grade = Units[unitId].grade;

    if (grade !== Grades.MAGIC) {
        return null;
    }

    const settings = CommandMenus.uncraft;

    return {
        id: `uncraft_${unitId}`,
        action: "uncraft",
        targetId: unitId,
        icon: settings.icon,
        label: settings.label,
        shortcut: "d",
        shortcutEnabled: false,
        tooltipTitle: settings.tooltipTitle,
        tooltipDescription: settings.tooltipDescription
    };
}

function CreateRecipeCommands(unitId) {
    const recipes = Units[unitId].recipeMenu;

    if (!recipes) return [];

    return recipes.map(recipe => {
        const targetUnit = Units[recipe.target];

        return {
            id: `craft_${recipe.target}`,
            action: "craft",
            targetId: recipe.target,
            icon: `./images/${recipe.target}.png`,
            label: targetUnit.name,
            shortcut: recipe.shortcut,
        };
    });
}

function CreateUnitCommands(unitId) {
    const commands = CreateRecipeCommands(unitId);

    const sellCommand = CreateSellCommand(unitId);
    const uncraftCommand = CreateUncraftCommand(unitId);

    if (sellCommand) {
        commands.push(sellCommand);
    }

    if (uncraftCommand) {
        commands.push(uncraftCommand);
    }

    return commands;
}
// --------------------------------------------------
// Execution
// --------------------------------------------------

function HandleExecutionResult(result) {
    if (!result) return;

    if (result.inventoryChanges) {
        InventoryUI.ApplyChanges(result.inventoryChanges);
    }

    if (result.resourceChanges) {
        ResourceUI.ApplyChanges(result.resourceChanges);
    }

    MessageUI.ShowResult(result);
    AudioManager.PlayResult(result);
    QuizSystem.HandleExecutionResult(result);
}

function ExecuteCommand(command) {
    if (!command) return;

    const result = CommandExecutor.Execute(command);

    HandleExecutionResult(result);
    RefreshSelection();
}

function HandleCommandClick(event) {
    const slot = event.target.closest(".command-slot");

    if (!slot || !event.currentTarget.contains(slot)) {
        return;
    }

    if (!CanProcessInput()) return;
    PlayPressEffect(slot);

    const shortcut = slot.dataset.shortcut;
    const command = CommandUI.GetCommandByShortcut(shortcut);

    ExecuteCommand(command);
}

// --------------------------------------------------
// Shortcut
// --------------------------------------------------

function HandleShortcut(event) {
    if (event.repeat) return;

    const key = event.key.toLowerCase();
    const command = CommandUI.GetCommandByShortcut(key);

    if (!command) return;
    if (command.shortcutEnabled === false) return;
    if (!CanProcessInput()) return;

    const commandElement = CommandUI.GetCommandElementByShortcut(key);
    PlayPressEffect(commandElement);

    event.preventDefault();

    ExecuteCommand(command);
}

// --------------------------------------------------
// Text command input
// --------------------------------------------------

function FocusMessageInput() {
    messageInputField.focus();
}

function SubmitTextCommand() {
    const text = messageInputField.value.trim();

    if (!text) {
        messageInputField.value = "";
        messageInputField.blur();
        return;
    }

    const result = CommandExecutor.ExecuteText(text);

    HandleExecutionResult(result);
    RefreshSelection();

    messageInputField.value = "";
    messageInputField.blur();
}

function HandleMessageInputSubmit(event) {
    event.preventDefault();

    SubmitTextCommand();
}

function HandleGlobalKeydown(event) {
    if (event.isComposing || event.keyCode === 229) {
        return;
    }

    if (document.activeElement === messageInputField) {
        return;
    }

    if (event.key === "Enter") {
        event.preventDefault();
        FocusMessageInput();
        return;
    }

    HandleShortcut(event);
}

// --------------------------------------------------
// Panel interactions
// --------------------------------------------------

function HandleActionClick(event) {
    const actionEntry = event.target.closest(".action-entry");

    if (!actionEntry || !event.currentTarget.contains(actionEntry)) {
        return;
    }
    if (!CanProcessInput()) return;

    PlayPressEffect(actionEntry);

    const actionId = actionEntry.dataset.actionId;
    const commands = ActionMenus[actionId] ?? [];

    selectedUnitId = null;
    CommandUI.SetCommands(commands);
    SelectionInfoUI.SetSelection({
        type: "action",
        id: actionId
    });
}

function HandleInventoryClick(event) {
    const unitEntry = event.target.closest(".unit-entry");

    if (!unitEntry || !event.currentTarget.contains(unitEntry)) {
        return;
    }
    if (!CanProcessInput()) return;

    PlayPressEffect(unitEntry);

    const unitId = unitEntry.dataset.unitId;

    selectedUnitId = unitId;

    const commands = CreateUnitCommands(unitId);
    CommandUI.SetCommands(commands);
    SelectionInfoUI.SetSelection({
        type: "unit",
        id: unitId
    });
}

// --------------------------------------------------
// Initialization
// --------------------------------------------------

function Initialize() {
    mainInventory = document.querySelector(".main-inventory");
    sideInventory = document.querySelector(".side-inventory");
    actionPanel = document.querySelector(".action-panel");
    commandPanel = document.querySelector(".command-panel");

    messageInput = document.querySelector(".message-input");
    messageInputField = document.querySelector(".message-input-field");

    mainInventory.addEventListener("click", HandleInventoryClick);
    sideInventory.addEventListener("click", HandleInventoryClick);
    actionPanel.addEventListener("click", HandleActionClick);
    commandPanel.addEventListener("click", HandleCommandClick);
    messageInput.addEventListener("submit", HandleMessageInputSubmit);

    document.addEventListener("keydown", HandleGlobalKeydown);
}

const InputController = {
    Initialize
};

export default InputController;
