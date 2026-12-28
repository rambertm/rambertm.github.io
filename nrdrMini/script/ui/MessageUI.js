
import { Resources } from "../data/GameData.js";
import Utils from "../utils/Utils.js";

let messageOverlay, messagePanel, messageLog, importantMessageOverlay, importantMessageContent;
let displayMode;

const MESSAGE_DURATION = 6000;
const IMPORTANT_MESSAGE_DURATION = 3500;

const CRAFT_MESSAGE_DURATIONS = {
    hidden_hinata: 10000,
};

let importantMessageTimer = null;

function GetResourceDisplayName(resourceId) {
    switch (resourceId) {
        case Resources.PODKUN:
            return "팟쿤";
        case Resources.LUMBER:
            return "목재";
        case Resources.GOLD:
            return "골드";
        case Resources.INFINITY_WISP:
            return "인피니티 위습";
        case Resources.CHAKRA_POINT:
            return "체내 차크라";
        default:
            return resourceId;
    }
}

function GetGachaDisplayName(gachaId) {
    switch (gachaId) {
        case "normalMagic":
            return "하급 도박";
        case "rare":
            return "중급 도박";
        case "unique":
            return "고급 도박";
        default:
            return gachaId;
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

function CreateMessage(text, color, className = "message-overlay-item") {
    const message = document.createElement("div");
    message.className = className;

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

    return `자원 지급: ${message.join(", ")}`;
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

function CreateUnitMessage(unitId, suffix, prefix = "", className = "message-overlay-item") {
    const displayData = Utils.GetUnitDisplayData(unitId);
    if (!displayData) return null;

    const message = document.createElement("div");
    message.className = className;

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
    if (missingResource) {
        const message = document.createElement("div");
        const resourceDisplayName = GetResourceDisplayName(missingResource.resourceId);
        const particle = Utils.GetSubjectParticle(resourceDisplayName);
        message.className = "message-overlay-item";
        message.append(
            Utils.CreateSpan(`${resourceDisplayName}${particle} 부족합니다.`, "red")
        );
        return message;
    }
    
    return null;
}

function CreateCraftMessage(result) {
    const displayData = Utils.GetUnitDisplayData(result.targetId);
    const messages = [];

    if (result.success) {
        if (displayData.entryText) {
            messages.push(CreateUnitMessage(result.targetId, "", "", "message-overlay-item left-margin"));
            messages.push(CreateMessage(`< ${displayData.entryText} >`, "#FF8080", "message-overlay-item left-margin"));
        }else {
            messages.push(CreateUnitMessage(result.targetId, "등장!!!"));
        }
        return messages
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
    const messages = [];
    let rewardPrefix = "";

    if (!result.success) {
        switch (result.reason) {
            case "INVALID_GACHA_TARGET":
                return CreateMessage("정의가 없어 수행할 수 없습니다.");

            case "INSUFFICIENT_RESOURCE_LUMBER":
                return CreateMessage("목재가 부족합니다.");

            case "INSUFFICIENT_RESOURCE_GOLD":
                return CreateMessage("골드가 부족합니다.");

            case "INSUFFICIENT_RESOURCE_UNIT":
                return CreateMessage("뽑기 대상 유닛이 존재하지 않습니다.");

            case "GACHA_FAILED":
                return CreateMessage(`${result.gachaName} 실패...`, "red");

            case "GACHA_FAILED_BUT_REWARDED":
                messages.push(
                    CreateMessage(`${result.gachaName} 실패`, "red")
                );
                rewardPrefix = `${result.gachaName} 실패로 `;
                break;
        }
    }

    for (const reward of result.rewards ?? []) {
        if (reward.type === "unit") {
            const suffix = rewardPrefix ? "획득!!!" : "획득!";

            messages.push(
                CreateUnitMessage(reward.unitId, suffix, rewardPrefix)
            );
        }
    }

    return messages;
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

function CreateNormalExchangeMessage(result) {
    const rewards = result.rewards;
    const messages = [];

    if (rewards) {
        for (const reward of rewards) {
            if (reward.type === "unit") {
                messages.push(CreateUnitMessage(reward.unitId, "획득!"));
            } else if (reward.type === "resource" && reward.resourceId === Resources.LUMBER) {
                messages.push(CreateMessage(`+${reward.amount} 나무 획득!`, "green"));
            }
        }
    }
    return messages;
}

function CreatePodkunBulkExchangeMessage(result) {
    const { normalCount, magicCount } = result.exchangeDetails;
    const totalCount = normalCount + magicCount;

    return [
        CreateMessage(`노말: ${normalCount}개`, "white"),
        CreateMessage(`매직: ${magicCount}개`, "#0279F0"),
        CreateMessage(
            `총 ${totalCount}개의 노말, 매직 유닛이 팟쿤으로 전환되었습니다!`,
            "yellow"
        )
    ];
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
            
            case "ALREADY_USED_PODKUN_EXCHANGE":
                return CreateMessage("이미 사용하였습니다.", "red");

            case "NO_EXCHANGE_UNIT":
                return CreateMessage("교환할 수 있는 노말, 매직 유닛이 없습니다.", "red");
        }
    }

    switch (result.subType) {
        case "PODKUN_BULK_EXCHANGE":
            return CreatePodkunBulkExchangeMessage(result);

        default:
            return CreateNormalExchangeMessage(result);
    }
}

function CreateBuyInfinityMaterialMessage(result) {
    if (!result.success) {
        switch (result.reason) {
            case "ALREADY_PURCHASED":
                return CreateMessage("이미 해당 인피니티 재료를 획득했습니다.", "red");

            case "INSUFFICIENT_RESOURCES":
                return CreateMessage("재료가 부족합니다.(인피니티 위습 + 300 골드 필요)", "red");

        }
    }

    const reward = result.reward;
    if (reward) {
        if (reward.type === "unit") {
            return CreateUnitMessage(result.reward.unitId, "획득!");
        }
    }
}

function CreateMissionMessage(result) {
    if (!result.success) {
        switch (result.reason) {
            case "INVALID_MISSION":
                return CreateMessage("임무 정의가 없어 수행할 수 없습니다.", "red");

            case "MISSION_LIMIT_REACHED":
                return CreateMessage("이미 해당 임무를 수행하였습니다.", "red");

            case "INSUFFICIENT_RESOURCE":
                return CreateMessage("재료가 부족합니다.", "red");

            case "CONDITION_NOT_MET":
                return CreateMessage("임무 수행의 필요조건을 충족하지 못했습니다.", "red");
        }
    }

    const messages = [];

    for (const reward of result.rewards ?? []) {
        if (reward.type === "unit") {
            messages.push(CreateUnitMessage(reward.unitId, "획득!", "임무 완료: "));
        } else if (reward.type === "resource") {
            messages.push(CreateMessage(`임무 완료: ${reward.amount} ${GetResourceDisplayName(reward.resourceId)} 획득!!`, "yellow"));
        }
    }

    return messages;
}

function CreateStatisticMessage(result) {
    const message = document.createElement("div");
    message.className = "message-overlay-item";

    message.append(
        Utils.CreateSpan(`${GetGachaDisplayName(result.targetId)} : `, "white")
    );
    message.append(
        Utils.CreateSpan(` 성공: ${result.data.success} 회,`, "green")
    )
    message.append(
        Utils.CreateSpan(` 실패: ${result.data.failure} 회`, "red")
    )
    return message;
}

function CreateQuizMessage(result, className) {
    return CreateUnitMessage(result.currentTargetId, "", "에구구~ 정답은 바로~ ", className)
}

function CreateCommandMessage(result) {
    if (!result.success) {
        switch (result.reason) {
            case "UNAVAILABLE_IN_MODE":
                return CreateMessage("현재 게임모드에서는 실행할 수 없습니다.", "red");
        }
    }
}

function CreateSystemMessage(message, className = "message-log-item") {
    if (message instanceof HTMLElement) {
        message.className = className;
        return message;
    }

    const element = document.createElement("div");
    element.className = className;

    if (typeof message === "string") {
        element.textContent = message;
        return element;
    }

    element.textContent = message.text ?? "";
    element.style.color = message.color ?? "";
    element.style.fontWeight = message.bold ? "bold" : "";
    element.style.fontStyle = message.italic ? "italic" : "";

    return element;
}

function ShowOverlayMessage(element) {
    ShowOverlayMessages([element]);
}

function ShowOverlayMessages(elements, duration = MESSAGE_DURATION) {
    for (const element of elements) {
        element.style.setProperty(
            "--message-duration",
            `${duration / 1000}s`
        );
    }

    messageOverlay.append(...elements);

    setTimeout(() => {
        for (const element of elements) {
            element.remove();
        }
    }, duration);
}

function ShowSystemMessage(message) {
    const element = CreateSystemMessage(message, "message-log-item");

    messageLog.appendChild(element);
    messageLog.scrollTop = messageLog.scrollHeight;

    if (displayMode === "popup") {
        const overlayElement = element.cloneNode(true);
        overlayElement.className = "message-overlay-item";

        ShowOverlayMessage(overlayElement);
    }
}

function ShowSystemMessages(messages) {
    const elements = messages.map(message =>
        CreateSystemMessage(message, "message-log-item")
    );

    messageLog.replaceChildren(...elements);
    messageLog.scrollTop = messageLog.scrollHeight;

    if (displayMode === "popup") {
        const overlayElements = elements.map(element => {
            const clone = element.cloneNode(true);
            clone.className = "message-overlay-item";
            return clone;
        });

        ShowOverlayMessages(overlayElements);
    }
}

function ShowResult(result) {
    if (!result) return;

    let message = null;
    let showDuration;

    switch (result.type) {
        case "CRAFT":
            message = CreateCraftMessage(result);
            showDuration = CRAFT_MESSAGE_DURATIONS[result.targetId];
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
        case "INFINITY_MATERIALS":
            message = CreateBuyInfinityMaterialMessage(result);
            break;
        case "MISSION":
            message = CreateMissionMessage(result);
            break;
        case "STATISTIC":
            message = CreateStatisticMessage(result);
            break;
        case "QUIZ":
            ShowSystemMessage(CreateQuizMessage(result, "message-log-item"));
            return;
        case "COMMAND":
            message = CreateCommandMessage(result);
            break;
        }

    if (!message) return;

    const messages = Array.isArray(message) ? message : [message];

    ShowOverlayMessages(messages, showDuration);
}

function CreateImportantMessageSegment(segment) {
    if (segment.type === "icon") {
        const image = document.createElement("img");
        image.src = segment.src;
        image.alt = segment.alt ?? "";
        image.className = "important-message-icon";

        return image;
    }

    const span = document.createElement("span");
    span.textContent = segment.text ?? "";
    span.style.color = segment.color ?? "white";

    return span;
}

function CreateImportantMessageLine(segments) {
    const line = document.createElement("div");
    line.className = "important-message-line";

    for (const segment of segments) {
        line.appendChild(CreateImportantMessageSegment(segment));
    }

    return line;
}

function ShowImportantMessage(lines) {
    if (!lines?.length) return;

    clearTimeout(importantMessageTimer);

    importantMessageContent.replaceChildren();

    for (const segments of lines) {
        importantMessageContent.appendChild(
            CreateImportantMessageLine(segments)
        );
    }

    importantMessageOverlay.hidden = false;

    importantMessageTimer = setTimeout(() => {
        importantMessageOverlay.hidden = true;
        importantMessageContent.replaceChildren();
        importantMessageTimer = null;
    }, IMPORTANT_MESSAGE_DURATION);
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

    ShowSystemMessages(messages);
    ShowImportantMessage(settings.importantMessage);
}

function Reset() {
    clearTimeout(importantMessageTimer);
    importantMessageTimer = null;

    importantMessageOverlay.hidden = true;
    importantMessageContent.textContent = "";

    messageOverlay.replaceChildren();
    messageLog.replaceChildren();
}

function ShowMessagePanel() {
    if (displayMode === "popup") {
        messagePanel.hidden = false;
    }
}

function HideMessagePanel() {
    if (displayMode === "popup") {
        messagePanel.hidden = true;
    }
}

function Initialize(options = {}) {
    ({
        displayMode = "fixed"
    } = options);

    messageOverlay = document.querySelector(".message-overlay");
    messageLog = document.querySelector(".message-log");
    importantMessageOverlay = document.querySelector("#important-message-overlay");
    importantMessageContent = importantMessageOverlay.querySelector(".important-message-content");

    if (displayMode === "popup") {
        messagePanel = document.querySelector(".message-panel");
    }
}

const MessageUI = {
    Initialize,
    ShowResult,
    ShowSystemMessage,
    ShowStageStart,
    ShowImportantMessage,
    Reset,
    ShowMessagePanel,
    HideMessagePanel
};

export default MessageUI;
