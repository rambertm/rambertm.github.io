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
import MissionSystem from "../systems/MissionSystem.js";
import ExchangeSystem from "../systems/ExchangeSystem.js";
import ScreenVFX from "./ScreenVFX/ScreenVFX.js";

const SELL_SHORTCUTS = {
    [Grades.NORMAL]: "f",
    [Grades.MAGIC]: "f",
    [Grades.RARE]: "f",
    [Grades.UNIQUE]: "u",
    [Grades.SPECIAL_UNIQUE]: "u"
};

const SELL_UNIT_SHORTCUTS = {
    ninja_scroll_1: "f",
};

const GACHA_UNIT_SHORTCUTS = {
    ninja_scroll_2: "q",
    ninja_scroll_3: "q",
    ninja_scroll_4: "q",
    ninja_scroll_5: "q",
};

const MENUS_NEED_COMMAND_REFRESH = new Set([ "hokageHouse" ]);

const GLOBAL_INPUT_LOCK_DURATION = 80;
let lastInputTime = -Infinity;

let selectedUnitId = null;
let selectedCommandShortcut = null;
let currentRefreshableMenu = null;
let messageArea, messageInputField, messagePanel;
let interactionMode;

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

function SetCommands(commands) {
    selectedCommandShortcut = null;
    CommandUI.SetCommands(commands);
}

// --------------------------------------------------
// Selection
// --------------------------------------------------

function ClearSelection() {
    selectedUnitId = null;
    selectedCommandShortcut = null;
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
function CreateGachaCommand(unitId) {
    const unit = Units[unitId];
    if (!unit) return null;

    const shortcut = GACHA_UNIT_SHORTCUTS[unitId]

    if (!shortcut) return null;

    const settings = CommandMenus.gacha;

    return {
        id: `gacha_${unitId}`,
        action: "gacha",
        targetId: unitId,
        icon: settings.icon,
        label: settings.label,
        shortcut,
        tooltipTitle: settings.tooltipTitle[unitId],
        tooltipDescription: settings.tooltipDescription[unitId]
    };
}

function CreateSellCommand(unitId) {
    const unit = Units[unitId];
    if (!unit) return null;

    const shortcut =
        SELL_UNIT_SHORTCUTS[unitId] ??
        SELL_SHORTCUTS[unit.grade];

    if (!shortcut) return null;

    const settings = CommandMenus.sell;

    const descriptionKey = unitId === "ninja_scroll_1"
        ? "ninja_scroll_1"
        : [Grades.NORMAL, Grades.MAGIC, Grades.RARE].includes(unit.grade)
            ? "normalMagic"
            : "unique";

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
            icon: recipe.target,
            label: targetUnit.name,
            shortcut: recipe.shortcut,
        };
    });
}

function CreateUnitCommands(unitId) {
    const commands = CreateRecipeCommands(unitId);

    const sellCommand = CreateSellCommand(unitId);
    const uncraftCommand = CreateUncraftCommand(unitId);
    const gachaCommand = CreateGachaCommand(unitId);

    if (sellCommand) {
        commands.push(sellCommand);
    }

    if (uncraftCommand) {
        commands.push(uncraftCommand);
    }

    if (gachaCommand) {
        commands.push(gachaCommand);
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

    if (result.stockChanges) {
        CommandUI.ApplyStockChanges(result.stockChanges);
    }

    MessageUI.ShowResult(result);
    AudioManager.PlayResult(result);
    ScreenVFX.PlayResult(result);
    QuizSystem.HandleExecutionResult(result);
}

function ExecuteCommand(command) {
    if (!command) return;

    const result = CommandExecutor.Execute(command);

    HandleExecutionResult(result);
    RefreshSelection();
}

function HandleCommandPointerUp(event) {
    const slot = event.target.closest(".command-slot");

    if (!slot || !event.currentTarget.contains(slot)) {
        if (interactionMode === "select-execute" && !event.target.closest(".command-slots")) {
            selectedCommandShortcut = null;
            currentRefreshableMenu = null
            CommandUI.Clear();
        }
        return;
    }

    if (!CanProcessInput()) return;

    PlayPressEffect(slot);

    const shortcut = slot.dataset.shortcut;
    const command = CommandUI.GetCommandByShortcut(shortcut);

    if (!command) return;

    if (interactionMode === "hover-click") {
        ExecuteCommand(command);
        return;
    }

    if (interactionMode === "select-execute") {
        if (selectedCommandShortcut === shortcut) {
            ExecuteCommand(command);
        } else {
            selectedCommandShortcut = shortcut;
            CommandUI.SelectCommand(shortcut);
        }
    }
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

function HandleMessagePanelClick(event) {
    if (messageArea.contains(event.target)) {
        return;
    }

    messageInputField.value = "";
    messagePanel.hidden = true;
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
    if (interactionMode === "hover-click") {
        messageInputField.blur();
    }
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
function EnrichCommands(commands) {
    return commands.map(command => {
        let stock;

        switch (command.action) {
            case "mission":
                stock = MissionSystem.GetRemainingCount(command.targetId);
                break;

            case "exchange":
                stock = ExchangeSystem.GetRemainingCount(command.targetId);
                break;
        }

        return stock === undefined
            ? command
            : { ...command, stock };
    });
}

function RefreshActionMenu() {
    if (!currentRefreshableMenu) return;

    const commands = ActionMenus[currentRefreshableMenu] ?? [];
    const enrichedCommands = EnrichCommands(commands);
    CommandUI.SetCommands(enrichedCommands);
}

const ActionHandlers = {
    openMenu(actionId) {
        const commands = ActionMenus[actionId] ?? [];

        selectedUnitId = null;
        currentRefreshableMenu = MENUS_NEED_COMMAND_REFRESH.has(actionId) ? actionId: null;

        const enrichedCommands = EnrichCommands(commands);
        SetCommands(enrichedCommands);
        SelectionInfoUI.SetSelection({
            type: "action",
            id: actionId
        });
    },

    openOverlay(_actionId) {
        MessageUI.ShowMessagePanel();
        FocusMessageInput();
    },
};

function HandleActionPointerUp(event) {
    const actionEntry = event.target.closest(".action-entry");

    if (!actionEntry || !event.currentTarget.contains(actionEntry)) {
        return;
    }
    if (!CanProcessInput()) return;

    PlayPressEffect(actionEntry);

    const actionId = actionEntry.dataset.actionId;
    const handlerName = actionEntry.dataset.actionHandler;

    ActionHandlers[handlerName]?.(actionId);
}

function HandleInventoryPointerUp(event) {
    const unitEntry = event.target.closest(".unit-entry");

    if (!unitEntry || !event.currentTarget.contains(unitEntry)) {
        return;
    }
    if (!CanProcessInput()) return;

    PlayPressEffect(unitEntry);

    const unitId = unitEntry.dataset.unitId;

    selectedUnitId = unitId;
    currentRefreshableMenu = null;

    const commands = CreateUnitCommands(unitId);
    SetCommands(commands);
    SelectionInfoUI.SetSelection({
        type: "unit",
        id: unitId
    });
}

// --------------------------------------------------
// Initialization
// --------------------------------------------------

function Initialize(options = {}) {
    ({
        interactionMode = "hover-click"
    } = options);

    messageInputField = document.querySelector("#message-input-field");

    if (interactionMode === "hover-click") {
        document.querySelector(".main-inventory").addEventListener("pointerup", HandleInventoryPointerUp);
        document.querySelector(".side-inventory").addEventListener("pointerup", HandleInventoryPointerUp);
        document.addEventListener("keydown", HandleGlobalKeydown);
    }else if (interactionMode === "select-execute") {
        document.querySelector(".normal-panel").addEventListener("pointerup", HandleInventoryPointerUp);
        document.querySelector(".upper-grade-panel").addEventListener("pointerup", HandleInventoryPointerUp);
        document.querySelector(".magic-panel").addEventListener("pointerup", HandleInventoryPointerUp);

        messagePanel = document.querySelector(".message-panel");
        messageArea = document.querySelector(".message-area");
        messagePanel.addEventListener("pointerup", HandleMessagePanelClick)
    }

    document.querySelector(".message-input").addEventListener("submit", HandleMessageInputSubmit);
    document.querySelector(".action-panel").addEventListener("pointerup", HandleActionPointerUp);
    document.querySelector(".command-panel").addEventListener("pointerup", HandleCommandPointerUp);
}

const InputController = {
    Initialize,
    RefreshActionMenu
};

export default InputController;
