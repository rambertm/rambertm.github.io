import TooltipUI from "./TooltipUI.js";

const commandSlots = new Map();
let currentCommands = new Map();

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
            continue;
        }

        slot.image.src = command.icon;
        slot.image.alt = command.label;
        slot.image.hidden = false;
    }
}

function SetCommands(commands) {
    currentCommands.clear();

    for (const command of commands) {
        currentCommands.set(command.shortcut, command);
    }

    RenderCommands();
}

function Clear() {
    currentCommands.clear();

    RenderCommands();
    TooltipUI.Hide();
}

function Initialize() {
    const elements = document.querySelectorAll(".command-slot");

    elements.forEach((element, index) => {
        const shortcut = COMMAND_SHORTCUTS[index];
        const image = element.querySelector(".command-icon");

        commandSlots.set(shortcut, {
            root: element,
            image
        });

        element.dataset.shortcut = shortcut;

        element.addEventListener("mouseenter", () => {
            const command = GetCommandByShortcut(shortcut);

            if (!command) return;

            TooltipUI.Show(command);
        });

        element.addEventListener("mouseleave", TooltipUI.Hide);
    });
}

const CommandUI = {
    Initialize,
    SetCommands,
    Clear,
    GetCommandByShortcut,
    GetCommandElementByShortcut
};

export default CommandUI;
