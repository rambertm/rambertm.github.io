import TooltipUI from "./TooltipUI.js";

const commandSlots = new Map();
let currentCommands = new Map();

const COMMAND_KEYS = [
    "q", "w", "e", "r",
    "z", "x", "c", "v"
];

function GetCommandByKey(key) {
    return currentCommands.get(key) ?? null;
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
}

function Initialize() {
    const elements = document.querySelectorAll(".command-slot");

    elements.forEach((element, index) => {
        const key = COMMAND_KEYS[index];
        const image = element.querySelector(".command-icon");

        commandSlots.set(key, {
            root: element,
            image
        });

        element.dataset.key = key;

        element.addEventListener("mouseenter", () => {
            const command = GetCommandByKey(key);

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
    GetCommandByKey
};

export default CommandUI;