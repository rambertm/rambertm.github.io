
import { Grades, Units, UnitsByGrade } from "../data/GameData.js";

const unitOrders = {
    [Grades.NORMAL]: [...UnitsByGrade[Grades.NORMAL]],
    [Grades.MAGIC]: [...UnitsByGrade[Grades.MAGIC]]
};

let grids;
let setupOptions;
let draggedUnit = null;
let startMessage, startButton;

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

function ShowStartButton() {
    startButton.hidden = false;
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
    startMessage = document.querySelector(".setup-options-message");
    startMessage.textContent = "유닛의 배치를 원하는 대로 조정해주세요.";

    startButton = document.querySelector(".setup-options-button");
    
    startButton.addEventListener("click", () => {
        onStart?.({
            [Grades.NORMAL]: [...unitOrders[Grades.NORMAL]],
            [Grades.MAGIC]: [...unitOrders[Grades.MAGIC]]
        });
    });

    setupOptions.replaceChildren();
    setupOptions.append(startMessage, startButton);
}

function Initialize(onStart) {
    grids = {
        [Grades.NORMAL]: document.querySelector(".setup-normal-unit"),
        [Grades.MAGIC]: document.querySelector(".setup-magic-unit")
    };

    setupOptions = document.querySelector(".setup-options");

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