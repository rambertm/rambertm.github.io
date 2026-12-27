import { Grades, Units, UnitsByGrade } from "../data/GameData.js";

const unitOrders = {
    [Grades.NORMAL]: [...UnitsByGrade[Grades.NORMAL]],
    [Grades.MAGIC]: [...UnitsByGrade[Grades.MAGIC]]
};

const DRAG_THRESHOLD = 5;

let grids;
let setupOptions;
let startButton, loadingMessage, modeSelector, progressBar;

let pointerState = null;

function RenderGrid(grade) {
    const images = unitOrders[grade].map(unitId => {
        const image = document.createElement("img");

        image.className = "setup-unit-image";
        image.src = `./images/${unitId}.png`;
        image.alt = Units[unitId].name;
        image.dataset.unitId = unitId;
        image.draggable = false;

        return image;
    });

    grids[grade].replaceChildren(...images);
}

function MoveUnit(grade, targetImage) {
    if (!targetImage) return;

    const order = unitOrders[grade];

    const fromIndex = order.indexOf(pointerState.unitId);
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
    progressBar.parentElement.hidden = true;
}

function UpdateProgress(progress) {
    progressBar.style.width = `${progress * 100}%`;
}

// ------------------------------
// Pointer Drag
// ------------------------------

function CreateDragGhost(image) {
    const ghost = image.cloneNode(true);

    ghost.className = "setup-drag-ghost";
    ghost.style.width = `${image.getBoundingClientRect().width}px`;
    ghost.style.height = `${image.getBoundingClientRect().height}px`;

    document.body.appendChild(ghost);

    return ghost;
}

function UpdateDragGhost(event) {
    if (!pointerState?.ghost) return;

    pointerState.ghost.style.left = `${event.clientX}px`;
    pointerState.ghost.style.top = `${event.clientY}px`;
}

function ClearDropTarget() {
    if (!pointerState?.targetImage) return;

    pointerState.targetImage.classList.remove("is-drop-target");
    pointerState.targetImage = null;
}

function CleanupDrag() {
    if (!pointerState) return;

    grids[pointerState.grade].classList.remove("is-dragging");

    pointerState.image.classList.remove("is-dragging");

    pointerState.ghost?.remove();

    ClearDropTarget();

    pointerState = null;
}

function UpdateDropTarget(event) {
    if (!pointerState?.dragging) return;

    const target = document.elementFromPoint(
        event.clientX,
        event.clientY
    );

    const targetImage = target?.closest(".setup-unit-image");

    const grade = pointerState.grade;

    const isValidTarget =
        targetImage &&
        grids[grade].contains(targetImage) &&
        targetImage !== pointerState.image;

    if (!isValidTarget) {
        ClearDropTarget();
        return;
    }

    if (pointerState.targetImage === targetImage) return;

    ClearDropTarget();

    targetImage.classList.add("is-drop-target");
    pointerState.targetImage = targetImage;
}

function StartDrag(event) {
    const image = event.target.closest(".setup-unit-image");

    if (!image) return;

    if (pointerState) return;

    if (event.pointerType === "mouse" && event.button !== 0) return;

    const grade = Object.keys(grids).find(key =>
        grids[key].contains(image)
    );

    if (!grade) return;

    pointerState = {
        pointerId: event.pointerId,
        grade,
        unitId: image.dataset.unitId,
        image,
        startX: event.clientX,
        startY: event.clientY,
        dragging: false,
        ghost: null,
        targetImage: null
    };

    grids[grade].setPointerCapture(event.pointerId);
}

function MoveDrag(event) {
    if (!pointerState) return;

    if (pointerState.pointerId !== event.pointerId) return;

    const state = pointerState;

    const deltaX = event.clientX - state.startX;
    const deltaY = event.clientY - state.startY;

    if (!state.dragging) {
        const distance = Math.hypot(deltaX, deltaY);

        if (distance < DRAG_THRESHOLD) return;

        state.dragging = true;

        state.image.classList.add("is-dragging");
        state.ghost = CreateDragGhost(state.image);

        grids[state.grade].classList.add("is-dragging");
    }

    UpdateDragGhost(event);
    UpdateDropTarget(event);
}

function EndDrag(event) {
    if (!pointerState) return;

    if (pointerState.pointerId !== event.pointerId) return;

    const state = pointerState;

    if (state.dragging) {
        const target = document.elementFromPoint(
            event.clientX,
            event.clientY
        );

        const targetImage = target?.closest(".setup-unit-image");

        if (
            targetImage &&
            grids[state.grade].contains(targetImage)
        ) {
            MoveUnit(state.grade, targetImage);
        }
    }

    CleanupDrag();
}

function CancelDrag(event) {
    if (!pointerState) return;

    if (pointerState.pointerId !== event.pointerId) return;

    CleanupDrag();
}

function InitializeGrid(grade) {
    const grid = grids[grade];

    RenderGrid(grade);

    grid.addEventListener("pointerdown", StartDrag);
    grid.addEventListener("pointermove", MoveDrag);
    grid.addEventListener("pointerup", EndDrag);
    grid.addEventListener("pointercancel", CancelDrag);
}

// ------------------------------
// Setup Options
// ------------------------------

function InitializeOptionField(onStart) {
    let isStarting = false;

    startButton.addEventListener("click", async () => {
        if (isStarting) return;

        isStarting = true;
        startButton.disabled = true;

        try {
            const mode = GetSelectedMode();

            await onStart?.({
                mode,
                unitOrders: {
                    [Grades.NORMAL]: [...unitOrders[Grades.NORMAL]],
                    [Grades.MAGIC]: [...unitOrders[Grades.MAGIC]]
                }
            });
        } catch (error) {
            console.error("Game initialization failed:", error);

            isStarting = false;
            startButton.disabled = false;
        }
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
    progressBar = setupOptions.querySelector("#loading-progress-bar");

    if (!grids[Grades.NORMAL] || !grids[Grades.MAGIC] || !setupOptions) {
        throw new Error("SetupUI: Required DOM elements not found.");
    }

    InitializeGrid(Grades.NORMAL);
    InitializeGrid(Grades.MAGIC);

    InitializeOptionField(onStart);
}

const SetupUI = {
    Initialize,
    ShowStartButton,
    UpdateProgress
};

export default SetupUI;