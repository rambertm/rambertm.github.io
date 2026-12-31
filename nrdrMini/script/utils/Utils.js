import { Units, GradeNames, GradeColors, UnitsByGrade } from "../data/GameData.js";
import Inventory from "../systems/Inventory.js";
import Filter from "./Badwords.js";

const badWordsFilter = new Filter();

const MisuLegendBoonusRewards = {
    unitIds: [
        "legend_yugito", "legend_yagura", "legend_roshi", "legend_han", "legend_utakata", "legend_fuu"
    ],
    reward: {
        type: "unit",
        unitId: "etc_chakra_element",
        amount: 2
    }
};

function GiveUnitBonusRewards(unitId) {
    const inventoryChanges = [];
    const rewardUnits = [];

    if (MisuLegendBoonusRewards.unitIds.includes(unitId)) {
        const reward = MisuLegendBoonusRewards.reward;
        for (let i = 0; i < reward.amount; i++) {
            inventoryChanges.push(
                Inventory.AddUnit(reward.unitId, 1)
            );

            rewardUnits.push({
                unitId: reward.unitId,
                reason: "추가 보상"
            });
        }
    }

    return {
        inventoryChanges,
        rewardUnits
    }
}

function PickRandom(items) {
    const index = Math.floor(Math.random() * items.length);
    return items[index];
}

function PickRandomUnit(grade) {
    const pool = UnitsByGrade[grade];

    if (!pool || pool.length === 0) {
        return null;
    }

    return PickRandom(pool);
}

function ContainsBadWords(text) {
    return badWordsFilter.isProfane(text);
}

function CleanWords(text) {
    return badWordsFilter.clean(text);
}

function HasBatchim(char) {
    const code = char.charCodeAt(0);

    if (code < 0xAC00 || code > 0xD7A3) {
        return false;
    }

    return (code - 0xAC00) % 28 !== 0;
};

function HasBatchimForName(text) {
    const lastChar = text.at(-1);

    if (/[0-9]/.test(lastChar)) {
        return ["0", "1", "3", "6", "7", "8"].includes(lastChar);
    }

    return HasBatchim(lastChar);
}

function GetSubjectParticle(text) {
    return HasBatchimForName(text) ? "이" : "가";
}

function CreateSpan(text, color) {
    const span = document.createElement("span");
    span.textContent = text;

    if (color) {
        span.style.color = color;
    }

    return span;
}

function FitText(element, maxFontSize = 16, minFontSize = 8) {
    let fontSize = maxFontSize;

    element.style.fontSize = `${fontSize}px`;

    while (
        element.scrollWidth > element.clientWidth &&
        fontSize > minFontSize
    ) {
        fontSize--;
        element.style.fontSize = `${fontSize}px`;
    }
}

function GetUnitDisplayData(unitId) {
    const unit = Units[unitId];
    if (!unit) return null;

    const grade = unit.grade;
    const gradeColors = GradeColors[grade];

    return {
        gradeName: GradeNames[grade],
        gradeColor: gradeColors.grade,
        nameColor: unit.nameColor ?? gradeColors.name,
        titleColor: gradeColors.title,
        name: unit.name,
        title: unit.title,
        entryText: unit.entryText
    };
}

const Utils = {
    GetSubjectParticle,
    CreateSpan,
    GetUnitDisplayData,
    FitText,
    PickRandomUnit,
    GiveUnitBonusRewards,
    ContainsBadWords,
    CleanWords
};

export default Utils;
