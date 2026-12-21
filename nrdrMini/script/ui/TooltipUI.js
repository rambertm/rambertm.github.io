import { Units, GradeNames, GradeColors } from "../data/GameData.js";
import AssetLoader from "../systems/AssetLoader.js";

let tooltip, unitTooltip, targetSection, targetRow, recipeSection, materials;
let generalTooltip, generalTitle, generalCost, generalDescription;

function CreateUnitRow(unitId, extraText) {
    const unit = Units[unitId];

    if (!unit) return null;

    const gradeColor = GradeColors[unit.grade];

    const row = document.createElement("div");
    row.className = "tooltip-unit-row";

    let grade = null;
    const gradeName = GradeNames[unit.grade];
    if (gradeName) {
        grade = document.createElement("span");
        grade.className = "tooltip-unit-grade";
        grade.textContent = `[${gradeName}]`;
        grade.style.color = gradeColor.grade;
    }

    const name = document.createElement("span");
    name.className = "tooltip-unit-name";
    name.textContent = unit.name;
    name.style.color = unit.nameColor ?? gradeColor.name;

    let title = null;
    if (unit.title) {
        title = document.createElement("span");
        title.className = "tooltip-unit-title";
        title.textContent = unit.title;
        title.style.color = gradeColor.title;
    }

    let addendum = null;
    if (unit.addendum) {
        addendum = document.createElement("span");
        addendum.className = "tooltip-unit-addendum";
        addendum.textContent = unit.addendum.text;
        addendum.style.color = unit.addendum.color;
    }

    let extra = null;
    if (typeof extraText === "string" && extraText.trim()) {
        extra = document.createElement("span");
        extra.className = "tooltip-unit-extra";
        extra.textContent = extraText;
    }

    if (grade) row.append(grade);
    row.append(name);
    if (title) row.append(title);
    if (addendum) row.append(addendum);
    if (extra) row.append(extra);

    return row;
}

function RenderMaterials(recipe) {
    materials.replaceChildren();

    if (!recipe) return;

    for (const [materialId, amount] of Object.entries(recipe)) {
        const row = CreateUnitRow(materialId, ` x ${amount}`);

        if (!row) continue;

        materials.appendChild(row);
    }
}

function ShowUnitTooltip(targetId, shortcut) {
    const unit = Units[targetId];

    if (!unit) {
        Hide();
        return;
    }

    targetRow.replaceChildren();

    const row = CreateUnitRow(targetId, `(${shortcut.toUpperCase()})`);

    if (!row) {
        Hide();
        return;
    }

    targetRow.appendChild(row);

    RenderMaterials(Units[targetId].recipe);

    unitTooltip.hidden = false;
    generalTooltip.hidden = true;
    tooltip.hidden = false;
}

function CreateTooltipSegment(segment) {
    if (segment.type === "icon") {
        const image = new Image();

        image.src = AssetLoader.GetImageSrc(segment.icon);
        image.className = "tooltip-icon";
        image.alt = segment.alt ?? "";

        return image;
    }

    const span = document.createElement("span");
    span.textContent = segment.text ?? "";
    span.style.color = segment.color ?? "white";

    return span;
}

function ShowGeneralTooltip(command) {
    const title = command.tooltipTitle ?? [];
    const cost = command.tooltipCost ?? [];
    const description = command.tooltipDescription ?? [];

    // 제목 생성
    generalTitle.replaceChildren();

    for (const segment of title) {
        generalTitle.append(
            CreateTooltipSegment(segment)
        );
    }

    // 단축키 표시
    if (command.shortcutEnabled !== false && command.shortcut) {
        const extra = document.createElement("span");
        extra.className = "tooltip-title-shortcut";
        extra.textContent = ` (${command.shortcut.toUpperCase()})`;
        generalTitle.append(extra);
    }

    // 비용 생성
    generalCost.replaceChildren();
    for (const segment of cost) {
        generalCost.append(
            CreateTooltipSegment(segment)
        );
    }


    // 본문 생성
    generalDescription.replaceChildren();

    for (const line of description) {
        const lineElement = document.createElement("div");

        for (const segment of line) {
            lineElement.append(
                CreateTooltipSegment(segment)
            );
        }

        generalDescription.append(lineElement);
    }

    unitTooltip.hidden = true;
    generalTooltip.hidden = false;
    tooltip.hidden = false;
}

function Show(command) {
    if (command.action === "craft") {
        ShowUnitTooltip(command.targetId, command.shortcut);
        return;
    }

    ShowGeneralTooltip(command);
}

function Hide() {
    if (!tooltip) return;

    tooltip.hidden = true;
}

function Initialize() {
    tooltip = document.querySelector("#tooltip");

    unitTooltip = tooltip.querySelector(".tooltip-unit");

    targetSection = unitTooltip.querySelector(".tooltip-target");
    targetRow = targetSection.querySelector(".tooltip-target-row");

    recipeSection = unitTooltip.querySelector(".tooltip-recipe");
    materials = recipeSection.querySelector(".tooltip-materials");

    const targetTitle = targetSection.querySelector(".tooltip-section-title");
    const recipeTitle = recipeSection.querySelector(".tooltip-section-title");

    targetTitle.textContent = "★ 조합";
    recipeTitle.textContent = "★ 필요유닛";

    generalTooltip = tooltip.querySelector(".tooltip-general");
    generalTitle = generalTooltip.querySelector(".tooltip-title");
    generalCost = generalTooltip.querySelector(".tooltip-cost");
    generalDescription = generalTooltip.querySelector(".tooltip-description");

    Hide();
}

const TooltipUI = {
    Initialize,
    Show,
    Hide
};

export default TooltipUI;
