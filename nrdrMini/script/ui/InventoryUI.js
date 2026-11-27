import { Units, Grades } from "../data/GameData.js";

const unitElements = new Map();
const gradePanels = new Map();

const FIXED_GRADES = new Set([
    Grades.NORMAL,
    Grades.MAGIC,
    Grades.SPECIAL_UNIQUE
]);

const DYNAMIC_GRADES = [
    Grades.UNIQUE,
    Grades.RARE,
    Grades.HIDDEN,
    Grades.LEGEND,
    Grades.ELITE,
    Grades.EPIC,
    Grades.SPECIAL,
    Grades.LIMIT,
    Grades.IMMORTAL,
    Grades.MISU,
    Grades.INFINITY_MAT,
    Grades.IMMORTAL_MAT,
    Grades.NINJA,
    Grades.ETC
];

function CreateElementReference(unitId, root) {
    const unit = Units[unitId];

    const element = {
        root,
        count: root.querySelector(".stack-count")
    };

    if (unit.displayType === "single") {
        element.image = root.querySelector(".unit-image");
    } else {
        element.images = root.querySelectorAll(".stack-image");
    }

    return element;
}

function UpdateStackDisplay(element, amount) {
    const { root, images, count } = element;

    root.classList.toggle("active", amount > 0);

    const visibleCount = Math.min(amount, 5);

    images.forEach((image, index) => {
        image.hidden = index >= visibleCount;
    });

    count.hidden = amount < 2;
    count.textContent = amount >= 2 ? amount : "";
}

function UpdateSingleDisplay(element, amount) {
    const { root, count } = element;

    root.classList.toggle("active", amount > 0);

    count.hidden = amount < 2;
    count.textContent = amount >= 2 ? amount : "";
}

function UpdateUnitDisplay(unitId, element, amount) {
    const unit = Units[unitId];

    if (unit.displayType === "single") {
        UpdateSingleDisplay(element, amount);
    } else {
        UpdateStackDisplay(element, amount);
    }
}

function CreateDynamicUnit(unitId, grade) {
    const panel = gradePanels.get(grade);

    if (!panel) return null;

    const unit = Units[unitId];

    const slot = document.createElement("div");
    slot.className = "unit-slot";

    const root = document.createElement("div");
    root.className = "unit-entry active";
    root.dataset.unitId = unitId;

    if (unit.displayType === "single") {
        const image = document.createElement("img");

        image.src = `../images/${unitId}.png`;
        image.alt = unit.name;
        image.className = "unit-image";

        root.appendChild(image);
    } else {
        for (let i = 0; i < 5; i++) {
            const image = document.createElement("img");

            image.src = `./images/${unitId}.png`;
            image.alt = unit.name;
            image.className = "stack-image";

            root.appendChild(image);
        }
    }

    const count = document.createElement("span");
    count.className = "stack-count";
    root.appendChild(count);

    slot.appendChild(root);
    panel.appendChild(slot);

    return CreateElementReference(unitId, root);
}

function UpdateFixedUnit(unitId, amount) {
    const element = unitElements.get(unitId);

    if (!element) return;

    UpdateUnitDisplay(unitId, element, amount);
}

function UpdateDynamicUnit(unitId, grade, amount) {
    let element = unitElements.get(unitId);

    // 보유 수량이 0이면 DOM 제거
    if (amount <= 0) {
        if (!element) return;

        element.root.parentElement.remove();
        unitElements.delete(unitId);
        return;
    }

    // 처음 획득한 유닛이면 DOM 생성
    if (!element) {
        element = CreateDynamicUnit(unitId, grade);

        if (!element) return;

        unitElements.set(unitId, element);
    }

    UpdateUnitDisplay(unitId, element, amount);
}

function UpdateUnitCount(unitId, amount) {
    const unit = Units[unitId];

    if (!unit) return;

    if (FIXED_GRADES.has(unit.grade)) {
        UpdateFixedUnit(unitId, amount);
    } else {
        UpdateDynamicUnit(unitId, unit.grade, amount);
    }
}

function ApplyChanges(inventoryChanges) {
    for (const change of inventoryChanges) {
        UpdateUnitCount(change.unitId, change.count);
    }
}

function InitializeGradePanels() {
    for (const grade of DYNAMIC_GRADES) {
        const panel = document.querySelector(`.${grade}-panel`);

        if (panel) {
            gradePanels.set(grade, panel);
        }
    }
}

function InitializeFixedUnits() {
    const elements = document.querySelectorAll(".fixed-unit");

    elements.forEach(element => {
        const unitId = element.dataset.unitId;

        unitElements.set(
            unitId,
            CreateElementReference(unitId, element)
        );

        // 초기에는 모든 고정 유닛을 숨김
        element.classList.remove("active");
    });
}

function Initialize() {
    InitializeGradePanels();
    InitializeFixedUnits();
}

const InventoryUI = {
    Initialize,
    ApplyChanges,
    UpdateUnitCount
};

export default InventoryUI;
