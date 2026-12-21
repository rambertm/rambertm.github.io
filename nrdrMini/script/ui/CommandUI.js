import TooltipUI from "./TooltipUI.js";
import AssetLoader from "../systems/AssetLoader.js";

const commandSlots = new Map();
let currentCommands = new Map();
let commandPanel;
let displayMode, interactionMode;

const COMMAND_SHORTCUTS = [
    "q", "w", "e", "r",
    "u", "f", "d", "g",
    "z", "x", "c", "v"
];

function GetCommandByShortcut(shortcut) {
    return currentCommands.get(shortcut) ?? null;
}

function GetCommandElementByShortcut(shortcut) {
    return commandSlots.get(shortcut)?.root ?? null;
}

function RenderCommands() {
    for (const [key, slot] of commandSlots) {
        const command = currentCommands.get(key);

        if (!command) {
            slot.image.src = "";
            slot.image.alt = "";
            slot.image.hidden = true;

            slot.stock.textContent = "";
            slot.stock.hidden = true;
            continue;
        }

        const imageSrc = AssetLoader.GetImageSrc(command.icon);

        if (imageSrc) {
            slot.image.src = imageSrc;
        }
        slot.image.alt = command.label;
        slot.image.hidden = false;

        if (command.stock !== undefined) {
            slot.stock.textContent = command.stock;
            slot.stock.hidden = false;
        } else {
            slot.stock.textContent = "";
            slot.stock.hidden = true;
        }
    }
}

function SetCommands(commands) {
    currentCommands.clear();

    for (const command of commands) {
        currentCommands.set(command.shortcut, command);
    }

    RenderCommands();

    if (displayMode === "popup") {
        commandPanel.hidden = false;
    }
}

function UpdateStock(shortcut, count) {
    const slot = commandSlots.get(shortcut);

    if (!slot) return;

    const stock = slot.stock;

    if (count === undefined || count === null) {
        stock.hidden = true;
        return;
    }

    stock.textContent = count;
    stock.hidden = false;
}

function ApplyStockChanges(stockChanges) {
    for (const change of stockChanges) {
        UpdateStock(change.shortcut, change.count);
    }
}

function ClearSelection() {
    for (const slot of commandSlots.values()) {
        slot.root.classList.remove("command-slot-selected");
        slot.root.classList.remove("button-press");
    }

    TooltipUI.Hide();
}

function SelectCommand(shortcut) {
    const command = GetCommandByShortcut(shortcut);

    if (!command) return;

    ClearSelection();

    const element = GetCommandElementByShortcut(shortcut);

    element.classList.add("command-slot-selected");

    TooltipUI.Show(command);
}

function Clear() {
    currentCommands.clear();

    RenderCommands();
    TooltipUI.Hide();
    ClearSelection();

    if (displayMode === "popup") {
        commandPanel.hidden = true;
    }
}

function Initialize(options = {}) {
    ({
        displayMode = "fixed",
        interactionMode = "hover-click"
    } = options);

    commandPanel = document.querySelector(".command-panel");

    if (displayMode === "popup") {
        commandPanel.hidden = true;
    }

    const elements = document.querySelectorAll(".command-slot");

    elements.forEach((element, index) => {
        const shortcut = COMMAND_SHORTCUTS[index];

        const image = element.querySelector(".command-icon");
        const stock = element.querySelector(".command-stock");

        commandSlots.set(shortcut, {
            root: element,
            image,
            stock
        });

        element.dataset.shortcut = shortcut;

        if (interactionMode === "hover-click") {
            element.addEventListener("mouseenter", () => {
                const command = GetCommandByShortcut(shortcut);

                if (!command) return;

                TooltipUI.Show(command);
            });

            element.addEventListener("mouseleave", TooltipUI.Hide);
        }
    });
}

const CommandUI = {
    Initialize,
    SetCommands,
    Clear,
    GetCommandByShortcut,
    GetCommandElementByShortcut,
    SelectCommand,
    ClearSelection,
    ApplyStockChanges
};

export default CommandUI;