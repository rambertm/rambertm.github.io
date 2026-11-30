
import { Units, GradeNames, GradeColors } from "../data/GameData.js";

const messageOverlay = document.querySelector(".message-overlay");

const MESSAGE_DURATION = 6000;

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

function CreateSpan(text, color) {
    const span = document.createElement("span");
    span.textContent = text;

    if (color) {
        span.style.color = color;
    }

    return span;
}

function CreateUnitMessage(unitId, suffix) {
    const displayData = GetUnitDisplayData(unitId);
    if (!displayData) return null;

    const message = document.createElement("div");
    message.className = "message-overlay-item";

    message.append(
        CreateSpan(`[${displayData.gradeName}] `, displayData.gradeColor),
        CreateSpan(displayData.name, displayData.nameColor)
    );

    if (displayData.title) {
        message.append(
            CreateSpan(` ${displayData.title}`, displayData.titleColor)
        );
    }

    message.append(
        document.createTextNode(` ${suffix}`)
    );

    return message;
}

function CreateInsufficientMaterialsMessage(result) {
    const missingUnit = result.missing?.[0];

    if (missingUnit) {
        const displayData = GetUnitDisplayData(missingUnit.unitId);
        if (!displayData) return null;

        const message = document.createElement("div");
        message.className = "message-overlay-item";

        if (displayData.gradeName) {
            message.append(
                CreateSpan(`[${displayData.gradeName}] `, displayData.gradeColor)
            );
        }

        message.append(
            CreateSpan(displayData.name, displayData.nameColor)
        );

        if (displayData.title) {
            message.append(
                CreateSpan(` ${displayData.title}`, displayData.titleColor)
            );
        }

        const particle = GetSubjectParticle(displayData.title ?? displayData.name);

        message.append(
            document.createTextNode(
                ` ${particle} ${missingUnit.shortage}개 부족합니다.`
            )
        );

        return message;
    }

    const missingResource = result.missingResources?.[0];
    if (!missingResource) return null;

    // 자원 부족 메시지는 추후 Resource 데이터에 맞춰 구현
    return null;
}

function CreateCraftMessage(result) {
    if (result.success) {
        return CreateUnitMessage(result.targetId, "등장!!!");
    }

    if (result.reason === "INSUFFICIENT_MATERIALS") {
        return CreateInsufficientMaterialsMessage(result);
    }

    return null;
}

function CreateGachaMessage(result) {
    if (!result.success) {
        switch (result.reason) {
            case "INSUFFICIENT_RESOURCE":
                return CreateMessage("목재가 부족합니다.");

            case "GACHA_FAILED":
                return CreateMessage(`${result.gachaName} 실패...`, "red");
        }

        return null;
    }

    if (result.reward?.type === "unit") {
        return CreateUnitMessage(result.reward.unitId, "획득!");
    }

    return null;
}

function CreateMessage(text, color) {
    const message = document.createElement("div");
    message.className = "message-overlay-item";

    message.append(
        CreateSpan(text, color)
    );

    return message;
}

function ShowResult(result) {
    if (!result) return;

    let message = null;

    switch (result.type) {
        case "CRAFT":
            message = CreateCraftMessage(result);
            break;

        case "GACHA":
            message = CreateGachaMessage(result);
            break;
    }

    if (!message) return;

    messageOverlay.append(message);

    setTimeout(() => {
        message.remove();
    }, MESSAGE_DURATION);
}

const MessageUI = {
    ShowResult
};

export default MessageUI;
