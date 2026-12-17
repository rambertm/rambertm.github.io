import Utils from "../utils/Utils.js";

let contentElement;

const ActionDisplayName = {
    podkun: "팟쿤 교환",
    ninja: "닌자 도구점",
    hokageHouse: "호카게 집무실",
    kageSummit: "5카게 회담",
    infinity_material_1: "인피니티 재료",
    infinity_material_2: "인피니티 재료"
}

function Clear() {
    contentElement.replaceChildren();
}

function ShowUnitInfo(unitId) {
    const displayData = Utils.GetUnitDisplayData(unitId);
    if (!displayData) return null;

    if (displayData.gradeName) {
        contentElement.append(
            Utils.CreateSpan(`[${displayData.gradeName}] `, displayData.gradeColor)
        );
    }
    contentElement.append(
        Utils.CreateSpan(displayData.name, displayData.nameColor)
    );

    if (displayData.title) {
        contentElement.append(
            Utils.CreateSpan(` ${displayData.title}`, displayData.titleColor)
        );
    }
    Utils.FitText(contentElement);
}

function ShowActionInfo(actionId) {
    const displayName = ActionDisplayName[actionId];
    if (!displayName) return null;

    contentElement.append(Utils.CreateSpan(`${displayName}`));
}

function SetSelection(selection) {
    Clear();

    switch (selection.type) {
        case "unit":
            ShowUnitInfo(selection.id);
            break;

        case "action":
            ShowActionInfo(selection.id);
            break;
    }
}

function Initialize() {
    contentElement = document.querySelector(".selection-info-content");
}

const SelectionInfoUI = {
    Initialize,
    SetSelection,
    Clear
};

export default SelectionInfoUI;
