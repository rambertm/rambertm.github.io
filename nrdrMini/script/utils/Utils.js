import { Units, GradeNames, GradeColors } from "../data/GameData.js";

const HasBatchim = (char) => {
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
        title: unit.title
    };
}

const Utils = {
    GetSubjectParticle,
    CreateSpan,
    GetUnitDisplayData
};

export default Utils;
