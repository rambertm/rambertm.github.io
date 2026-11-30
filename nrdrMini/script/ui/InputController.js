import { Units, ActionMenus } from "../data/GameData.js";
import CommandExecutor from "./CommandExecutor.js";
import Inventory from "../systems/Inventory.js";
import CommandUI from "./CommandUI.js";
import InventoryUI from "./InventoryUI.js";
import ResourceUI from "./ResourceUI.js";
import MessageUI from "./MessageUI.js";
import AudioManager from "./AudioManager.js";

let selectedUnitId = null;

let commandPanel = null;
let inventoryPanel = null;
let actionPanel = null;

let messageInput = null;
let messageInputField = null;

// --------------------------------------------------
// Selection
// --------------------------------------------------

function ClearSelection() {
    selectedUnitId = null;
    CommandUI.Clear();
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

// --------------------------------------------------
// Execution
// --------------------------------------------------

function HandleExecutionResult(result) {
    if (!result) return;

    InventoryUI.ApplyChanges(result.inventoryChanges);
    ResourceUI.ApplyChanges(result.resourceChanges);
    MessageUI.ShowResult(result);
    AudioManager.PlayResult(result);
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

    const shortcut = slot.dataset.shortcut;
    const command = CommandUI.GetCommandByShortcut(shortcut);

    ExecuteCommand(command);
}

// --------------------------------------------------
// Shortcut
// --------------------------------------------------

function HandleShortcut(event) {
    const command = CommandUI.GetCommandByShortcut(event.key);

    if (!command) return;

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

    const actionId = actionEntry.dataset.actionId;
    const commands = ActionMenus[actionId] ?? [];

    selectedUnitId = null;
    CommandUI.SetCommands(commands);
}

function HandleInventoryClick(event) {
    const unitEntry = event.target.closest(".unit-entry");

    if (!unitEntry || !event.currentTarget.contains(unitEntry)) {
        return;
    }

    const unitId = unitEntry.dataset.unitId;

    selectedUnitId = unitId;

    const commands = CreateRecipeCommands(unitId);

    CommandUI.SetCommands(commands);
}

// --------------------------------------------------
// Initialization
// --------------------------------------------------

function Initialize() {
    commandPanel = document.querySelector(".command-panel");
    inventoryPanel = document.querySelector(".inventory-area");
    actionPanel = document.querySelector(".action-panel");

    messageInput = document.querySelector(".message-input");
    messageInputField = document.querySelector(".message-input-field");

    commandPanel.addEventListener("click", HandleCommandClick);
    inventoryPanel.addEventListener("click", HandleInventoryClick);
    actionPanel.addEventListener("click", HandleActionClick);

    messageInput.addEventListener("submit", HandleMessageInputSubmit);

    document.addEventListener("keydown", HandleGlobalKeydown);
}

const InputController = {
    Initialize
};

export default InputController;
