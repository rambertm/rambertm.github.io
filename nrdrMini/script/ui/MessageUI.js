
import { Resources } from "../data/GameData.js";
import Utils from "../utils/Utils.js";

const messageOverlay = document.querySelector(".message-overlay");
const messageLog = document.querySelector(".message-log");

const MESSAGE_DURATION = 6000;

function GetResourceDisplayName(resourceId) {
    switch (resourceId) {
        case Resources.PODKUN:
            return "팟쿤";
        case Resources.LUMBER:
            return "목재";
        case Resources.GOLD:
            return "골드";
        default:
            return resourceId;
    }
}

function GetResourceUnit(resourceId) {
    switch (resourceId) {
        case Resources.PODKUN:
            return "마리";
        case Resources.LUMBER:
            return "개";
        case Resources.GOLD:
            return "";
        default:
            return "";
    }
}

function CreateMessage(text, color) {
    const message = document.createElement("div");
    message.className = "message-overlay-item";

    message.append(
        Utils.CreateSpan(text, color)
    );

    return message;
}


function CreateResourceRewardMessage(resources) {
    const entries = Object.entries(resources ?? {});

    if (entries.length === 0) return null;

    const message = entries.map(([resourceId, amount]) => {
        const name = GetResourceDisplayName(resourceId);
        const unit = GetResourceUnit(resourceId);

        return `${name} ${amount}${unit}`;
    });

    return `${message.join(", ")}이 지급되었습니다.`;
}

function CreateStageRewardUnitMessage(unitId, reason) {
    const displayData = Utils.GetUnitDisplayData(unitId);
    if (!displayData) return null;

    const message = document.createElement("div");
    message.className = "message-log-item";

    message.append(
        document.createTextNode(`${reason}: `),
        ...(displayData.gradeName
            ? [Utils.CreateSpan(`[${displayData.gradeName}] `, displayData.gradeColor)]
            : []),
        Utils.CreateSpan(displayData.name, displayData.nameColor)
    );

    if (displayData.title) {
        message.append(
            Utils.CreateSpan(` ${displayData.title}`, displayData.titleColor)
        );
    }

    return message;
}

function CreateUnitMessage(unitId, suffix, prefix = "") {
    const displayData = Utils.GetUnitDisplayData(unitId);
    if (!displayData) return null;

    const message = document.createElement("div");
    message.className = "message-overlay-item";

    if (prefix) {
        message.append(
            document.createTextNode(`${prefix} `)
        );
    }

    if (displayData.gradeName) {
        message.append(
            Utils.CreateSpan(`[${displayData.gradeName}] `, displayData.gradeColor)
        );
    }
    message.append(
        Utils.CreateSpan(displayData.name, displayData.nameColor)
    );

    if (displayData.title) {
        message.append(
            Utils.CreateSpan(` ${displayData.title}`, displayData.titleColor)
        );
    }

    if (suffix) {
        message.append(
            document.createTextNode(` ${suffix}`)
        );
    }

    return message;
}

function CreateInsufficientMaterialsMessage(result) {
    const missingUnit = result.missing?.[0];

    if (missingUnit) {
        const displayData = Utils.GetUnitDisplayData(missingUnit.unitId);
        if (!displayData) return null;

        const message = document.createElement("div");
        message.className = "message-overlay-item";

        if (displayData.gradeName) {
            message.append(
                Utils.CreateSpan(`[${displayData.gradeName}] `, displayData.gradeColor)
            );
        }

        message.append(
            Utils.CreateSpan(displayData.name, displayData.nameColor)
        );

        if (displayData.title) {
            message.append(
                Utils.CreateSpan(` ${displayData.title}`, displayData.titleColor)
            );
        }

        const particle = Utils.GetSubjectParticle(displayData.title ?? displayData.name);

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

function CreateUncraftMessage(result) {
    if (!result.success) {
        switch (result.reason) {
            case "NOT_UNCRAFTABLE":
                return CreateMessage("대상을 해체할 수 없습니다.", "red");

            case "INSUFFICIENT_TARGET":
                return CreateMessage("해체할 대상이 없습니다.", "red");
            
            case "UNCRAFT_FAILED":
                return CreateMessage("유닛 해체 실패 ...", "red");
        }
    }

    const messages = [
        CreateMessage("해체 성공~!!!", "yellow")
    ];

    const bonusLumber = result.bonusLumber;
    if (bonusLumber) {
        messages.push(
            CreateMessage(`10% 확률 당첨!!! (+${result.bonusLumberAmount} 목재)`, "green")
        );
    }
    
    return messages;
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

function CreateSellMessage(result) {
    if (!result.success) {
        switch (result.reason) {
            case "NOT_SELLABLE":
                return CreateMessage("판매 불가능한 유닛입니다.");

            case "INSUFFICIENT_TARGET":
                return CreateMessage("판매할 수 있는 유닛이 없습니다.");

            case "SELL_FAILED": {
                const messages = [
                    CreateMessage("유닛 팔기 실패 ㅠ.ㅠ ....", "red")
                ];

                for (const reward of result.rewards ?? []) {
                    if (reward.type === "unit") {
                        messages.push(
                            CreateUnitMessage(reward.unitId, "획득!", "★ 유닛 팔기 실패로")
                        );
                    }
                }

                return messages;
            }
        }
    }

    const messages = [
        CreateMessage("유닛 팔기 성공~!!!", "yellow")
    ];

    const bonusLumber = result.rewards?.find(
        reward =>
            reward.type === "resource" &&
            reward.resourceId === Resources.LUMBER
    );

    if (bonusLumber) {
        messages.push(
            CreateMessage(`10% 확률 당첨!!! (+${bonusLumber.amount} 목재)`, "green")
        );
    }

    return messages;
}

function CreateExchangeMessage(result) {
    if (!result.success) {
        switch (result.reason) {
            case "INVALID_EXCHANGE_TARGET":
                return CreateMessage("수행할 수 없는 명령입니다.", "red");

            case "INSUFFICIENT_RESOURCE":
                return CreateMessage("팟쿤이 부족합니다.", "red");
            
            case "EXCHANGE_FAILED_CHAKRA":
                return CreateMessage("※ 차크라 획득에 실패하였습니다...", "red");

            case "EXCHANGE_FAILED_LUMBER":
                return CreateMessage("나무 획득 실패!", "red");
        }
    }

    const reward = result.reward;
    if (reward){
        if (reward.type === "unit") {
            return CreateUnitMessage(result.reward.unitId, "획득!");
        }else if (reward.type === "resource" && reward.resourceId === Resources.LUMBER) {
            return CreateMessage(`+${reward.amount} 나무 획득!`, "green")
        }
    }
}

function CreateSystemMessage(message) {
    const element = document.createElement("div");
    element.className = "message-log-item";

    if (typeof message === "string") {
        element.textContent = message;
        return element;
    }

    if (message instanceof HTMLElement) {
        return message;
    }

    element.textContent = message.text ?? "";
    element.style.color = message.color ?? "";
    element.style.fontWeight = message.bold ? "bold" : "";
    element.style.fontStyle = message.italic ? "italic" : "";

    return element;
}

function ShowSystemMessage(message) {
    messageLog.appendChild(CreateSystemMessage(message));
    messageLog.scrollTop = messageLog.scrollHeight;
}

function ShowSystemMessages(messages) {
    for (const message of messages) {
        messageLog.appendChild(CreateSystemMessage(message));
    }

    messageLog.scrollTop = messageLog.scrollHeight;
}

function ShowResult(result) {
    if (!result) return;

    let message = null;

    switch (result.type) {
        case "CRAFT":
            message = CreateCraftMessage(result);
            break;
        case "UNCRAFT":
            message = CreateUncraftMessage(result);
            break;
        case "GACHA":
            message = CreateGachaMessage(result);
            break;
        case "SELL":
            message = CreateSellMessage(result);
            break;
        case "EXCHANGE":
            message = CreateExchangeMessage(result);
            break;
    }

    if (!message) return;

    const messages = Array.isArray(message) ? message : [message];

    messageOverlay.append(...messages);

    setTimeout(() => {
        for (const element of messages) {
            element.remove();
        }
    }, MESSAGE_DURATION);
}

function ShowStageStart(settings, rewardResult) {
    const messages = [];

    if (settings.startMessage?.intro) {
        messages.push({
            text: settings.startMessage.intro,
            color: "red",
            bold: true
        });
    }

    const resourceMessage = CreateResourceRewardMessage(settings.initialRewards?.resources);

    if (resourceMessage) {
        messages.push(resourceMessage);
    }

    for (const reward of rewardResult.units ?? []) {
        const message = CreateStageRewardUnitMessage(reward.unitId, reward.reason);

        if (message) {
            messages.push(message);
        }
    }

    if (settings.startMessage?.objective) {
        messages.push(settings.startMessage.objective);
    }

    messageLog.replaceChildren();
    ShowSystemMessages(messages);
}

function Reset() {
    messageOverlay.replaceChildren();
    messageLog.replaceChildren();
}

const MessageUI = {
    ShowResult,
    ShowSystemMessage,
    ShowStageStart,
    Reset
};

export default MessageUI;
