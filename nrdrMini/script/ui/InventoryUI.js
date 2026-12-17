
import { Units, Grades } from "../data/GameData.js";

let maxStackImages = 5;

const unitElements = new Map();
const fixedGradePanels = new Map();
const dynamicGradePanels = new Map();

const FIXED_GRADES = new Set([
    Grades.NORMAL,
    Grades.MAGIC,
    Grades.SPECIAL_UNIQUE
]);

const ORDERED_GRADES = new Set([
    Grades.NORMAL,
    Grades.MAGIC,
]);

const ALWAYS_SHOW_GRADES = new Set([
    Grades.UNIQUE,
    Grades.RARE,
    Grades.HIDDEN,
    Grades.LEGEND,
]);

const DYNAMIC_GRADES = [
    Grades.UNIQUE,
    Grades.RARE,
    Grades.HIDDEN,
    Grades.LEGEND,
    Grades.MISU,
    Grades.LIMIT,
    Grades.SPECIAL,
    Grades.ELITE,
    Grades.EPIC,
    Grades.INFINITY,
    Grades.IMMORTAL,
    Grades.INFINITY_MAT,
    Grades.IMMORTAL_MAT,
    Grades.SPECIAL_MAT,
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

function CreateUnitElement(unitId) {
    const unit = Units[unitId];

    const slot = document.createElement("div");
    slot.className = "unit-slot";

    const root = document.createElement("div");
    root.className = "unit-entry";
    root.dataset.unitId = unitId;

    if (unit.displayType === "single") {
        const image = document.createElement("img");

        image.src = `./images/${unitId}.png`;
        image.alt = unit.name;
        image.className = "unit-image";

        root.appendChild(image);
    } else {
        for (let i = 0; i < maxStackImages; i++) {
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

    return {
        slot,
        element: CreateElementReference(unitId, root)
    };
}

function UpdateStackDisplay(element, amount) {
    const { root, images, count } = element;

    root.hidden = amount <= 0;

    const visibleCount = Math.min(amount, maxStackImages);

    images.forEach((image, index) => {
        image.hidden = index >= visibleCount;
    });

    count.hidden = amount < 2;
    count.textContent = amount >= 2 ? amount : "";
}

function UpdateSingleDisplay(element, amount) {
    const { root, count } = element;

    root.hidden = amount <= 0;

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

function SetUnitOrders(unitOrders) {
    for (const grade of ORDERED_GRADES) {
        const panel = fixedGradePanels.get(grade);

        panel.replaceChildren();

        for (const unitId of unitOrders[grade]) {
            const { slot, element } = CreateUnitElement(unitId);

            unitElements.set(unitId, element);
            panel.appendChild(slot);
        }
    }
}

function UpdateDynamicGradePanelVisibility(grade) {
    const panel = dynamicGradePanels.get(grade);

    if (!panel) return;

    if (ALWAYS_SHOW_GRADES.has(grade)) {
        return;
    }

    panel.hidden = panel.children.length === 0;
}

function CreateDynamicUnit(unitId, grade) {
    const panel = dynamicGradePanels.get(grade);

    if (!panel) return null;

    const { slot, element } = CreateUnitElement(unitId);

    panel.appendChild(slot);

    return element;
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

        UpdateDynamicGradePanelVisibility(grade);

        return;
    }

    // 처음 획득한 유닛이면 DOM 생성
    if (!element) {
        element = CreateDynamicUnit(unitId, grade);

        if (!element) return;

        unitElements.set(unitId, element);
    }

    UpdateUnitDisplay(unitId, element, amount);
    UpdateDynamicGradePanelVisibility(grade);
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

function Reset() {
    for (const [unitId, element] of unitElements) {
        if (FIXED_GRADES.has(Units[unitId].grade)) {
            element.root.hidden = true;
            element.count.hidden = true;
            element.count.textContent = "";
        } else {
            element.root.parentElement.remove();
            unitElements.delete(unitId);
        }
    }

    for (const [grade, panel] of dynamicGradePanels) {
        panel.replaceChildren();
        if (!ALWAYS_SHOW_GRADES.has(grade)) {
            panel.hidden = true;
        }
    }
}

function InitializeFixedGradePanels() {
    fixedGradePanels.set(
        Grades.NORMAL,
        document.querySelector(".normal-panel")
    );

    fixedGradePanels.set(
        Grades.MAGIC,
        document.querySelector(".magic-panel")
    );

    fixedGradePanels.set(
        Grades.SPECIAL_UNIQUE,
        document.querySelector(".ska-sto-panel")
    );
}

function InitializeDynamicGradePanels() {
    for (const grade of DYNAMIC_GRADES) {
        const panel = document.querySelector(`.${grade}-panel`);

        if (panel) {
            dynamicGradePanels.set(grade, panel);
        }
    }
}

function InitializeFixedUnits() {
    const elements = document.querySelectorAll(".fixed-unit");

    elements.forEach(root => {
        const unitId = root.dataset.unitId;
        const unit = Units[unitId];

        if (!unit || unit.grade !== Grades.SPECIAL_UNIQUE) return;

        unitElements.set(unitId, CreateElementReference(unitId, root));

        root.hidden = true;
    });
}

function Initialize(options = {}) {
    ({
        maxStackImages = 5,
    } = options);

    InitializeFixedGradePanels();
    InitializeDynamicGradePanels();
    InitializeFixedUnits();
}

const InventoryUI = {
    Initialize,
    SetUnitOrders,
    ApplyChanges,
    UpdateUnitCount,
    Reset
};

export default InventoryUI;
