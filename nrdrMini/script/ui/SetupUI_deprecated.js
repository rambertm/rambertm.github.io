
import { Grades, Units, UnitsByGrade } from "../data/GameData.js";

const unitOrders = {
    [Grades.NORMAL]: [...UnitsByGrade[Grades.NORMAL]],
    [Grades.MAGIC]: [...UnitsByGrade[Grades.MAGIC]]
};

let grids;
let setupOptions;
let draggedUnit = null;
let startButton, loadingMessage, modeSelector;

function RenderGrid(grade) {
    const images = unitOrders[grade].map(unitId => {
        const image = document.createElement("img");

        image.className = "setup-unit-image";
        image.src = `./images/${unitId}.png`;
        image.alt = Units[unitId].name;
        image.dataset.unitId = unitId;
        image.draggable = true;

        image.addEventListener("dragstart", event => {
            draggedUnit = { grade, unitId };

            event.dataTransfer.effectAllowed = "move";
            event.dataTransfer.setData("text/plain", unitId);
        });

        image.addEventListener("dragend", () => {
            draggedUnit = null;
        });

        return image;
    });

    grids[grade].replaceChildren(...images);
}

function MoveUnit(grade, targetImage) {
    if (!draggedUnit || draggedUnit.grade !== grade) return;
    if (!targetImage) return;

    const order = unitOrders[grade];
    const fromIndex = order.indexOf(draggedUnit.unitId);
    const toIndex = order.indexOf(targetImage.dataset.unitId);

    if (fromIndex < 0 || toIndex < 0 || fromIndex === toIndex) return;

    const [unitId] = order.splice(fromIndex, 1);
    order.splice(toIndex, 0, unitId);

    RenderGrid(grade);
}

function GetSelectedMode() {
    return modeSelector.querySelector(
        'input[name="game-mode"]:checked'
    )?.value;
}

function ShowStartButton() {
    startButton.hidden = false;
    loadingMessage.hidden = true;
}

function InitializeGrid(grade) {
    const grid = grids[grade];

    RenderGrid(grade);

    grid.addEventListener("dragover", event => {
        if (!draggedUnit || draggedUnit.grade !== grade) return;

        event.preventDefault();
        event.dataTransfer.dropEffect = "move";
    });

    grid.addEventListener("drop", event => {
        if (!draggedUnit || draggedUnit.grade !== grade) return;

        event.preventDefault();

        const targetImage = event.target.closest(".setup-unit-image");

        if (!targetImage || !grid.contains(targetImage)) return;

        MoveUnit(grade, targetImage);
    });
}

function InitializeOptionField(onStart) {
    startButton.addEventListener("click", () => {
        const mode = GetSelectedMode();

        onStart?.({
            mode,
            unitOrders: {
                [Grades.NORMAL]: [...unitOrders[Grades.NORMAL]],
                [Grades.MAGIC]: [...unitOrders[Grades.MAGIC]]
            }
        });
    });
}

function Initialize(onStart) {
    grids = {
        [Grades.NORMAL]: document.querySelector(".setup-normal-unit"),
        [Grades.MAGIC]: document.querySelector(".setup-magic-unit")
    };

    setupOptions = document.querySelector(".setup-options");
    loadingMessage = setupOptions.querySelector(".setup-options-loading");
    startButton = setupOptions.querySelector(".setup-options-button");
    modeSelector = setupOptions.querySelector(".setup-mode-selector");

    if (!grids[Grades.NORMAL] || !grids[Grades.MAGIC] || !setupOptions) {
        throw new Error("SetupUI: Required DOM elements not found.");
    }

    InitializeGrid(Grades.NORMAL);
    InitializeGrid(Grades.MAGIC);
    InitializeOptionField(onStart);
}

const SetupUI = {
    Initialize,
    ShowStartButton
};

export default SetupUI;
