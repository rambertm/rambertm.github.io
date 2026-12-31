import Utils from "../utils/Utils.js";

let dialogueLayer;
let dialogueContainer;

function ValidatePlayerName(playerName) {
    const name = playerName.trim();

    if (!name) {
        return {
            valid: false,
            message: "닉네임을 입력해 주세요."
        };
    }

    if ([...name].length > 20) {
        return {
            valid: false,
            message: "닉네임은 20자 이하로 입력해 주세요."
        };
    }

    if (Utils.ContainsBadWords(name)) {
        return {
            valid: false,
            message: "닉네임에 사용할 수 없는 문자가 포함되어 있습니다."
        };
    }

    return {
        valid: true,
        value: name
    };
}

function FormatDate(timestamp) {
    if (!timestamp) return "";

    const date = timestamp.toDate();

    return new Intl.DateTimeFormat("sv-SE", {
        timeZone: "Asia/Seoul",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).format(date).replaceAll("-", ".");
}

function CreateButton(text, className, onClick) {
    const button = document.createElement("button");

    button.type = "button";
    button.className = className;
    button.textContent = text;
    button.addEventListener("click", onClick);

    return button;
}

function CreateScoreSubmitContent({ title, message, score, confirmText, cancelText, onConfirm, onCancel }) {
    const content = document.createElement("div");
    content.className = "dialogue-content";

    const titleElement = document.createElement("h2");
    titleElement.className = "dialogue-title";
    titleElement.textContent = title;

    const messageElement = document.createElement("p");
    messageElement.className = "dialogue-message";
    messageElement.textContent = message;

    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.className = "dialogue-name-input";
    nameInput.placeholder = "닉네임";
    nameInput.maxLength = 20;

    const scoreElement = document.createElement("div");
    scoreElement.className = "dialogue-score";

    const scoreLabel = document.createElement("span");
    scoreLabel.className = "dialogue-score-label";
    scoreLabel.textContent = "최종 점수";

    const scoreValue = document.createElement("span");
    scoreValue.className = "dialogue-score-value";
    scoreValue.textContent = `${score}점`;

    scoreElement.append(scoreLabel, scoreValue);

    const buttonGroup = document.createElement("div");
    buttonGroup.className = "dialogue-buttons";

    const confirmButton = CreateButton(
        confirmText,
        "dialogue-button confirm-button",
        async () => {
            const playerName = nameInput.value;
            const validation = ValidatePlayerName(playerName);

            if (!validation.valid) {
                nameInput.focus();
                messageElement.textContent = validation.message;
                return;
            }

            confirmButton.disabled = true;

            try {
                const shouldEnable = await onConfirm?.(validation.value);

                if (shouldEnable) {
                    confirmButton.disabled = false;
                }
            } catch (error) {
                console.error("DialogueUI: Confirm callback failed.", error);
                confirmButton.disabled = false;
            }
        }
    );

    const cancelButton = CreateButton(
        cancelText,
        "dialogue-button cancel-button",
        () => {
            Hide();
            onCancel?.();
        }
    );

    buttonGroup.append(cancelButton, confirmButton);

    content.append(
        titleElement,
        messageElement,
        nameInput,
        scoreElement,
        buttonGroup
    );

    return {
        content,
        initialFocus: nameInput
    };
}

function CreateConfirmContent({ title, message, confirmText, cancelText, onConfirm, onCancel }) {
    const content = document.createElement("div");
    content.className = "dialogue-content";

    const titleElement = document.createElement("h2");
    titleElement.className = "dialogue-title";
    titleElement.textContent = title;

    const messageElement = document.createElement("p");
    messageElement.className = "dialogue-message";
    messageElement.textContent = message;

    const buttonGroup = document.createElement("div");
    buttonGroup.className = "dialogue-buttons";

    const confirmButton = CreateButton(
        confirmText,
        "dialogue-button confirm-button",
        () => {
            Hide();
            onConfirm?.();
        }
    );

    const cancelButton = CreateButton(
        cancelText,
        "dialogue-button cancel-button",
        () => {
            Hide();
            onCancel?.();
        }
    );

    buttonGroup.append(cancelButton, confirmButton);

    content.append(
        titleElement,
        messageElement,
        buttonGroup
    );

    return {
        content,
        initialFocus: confirmButton
    };
}

function CreateRankingItem(ranking, index) {
    const item = document.createElement("div");
    item.className = "dialogue-ranking-item";

    const rank = document.createElement("span");
    rank.className = "dialogue-ranking-rank";
    rank.textContent = index + 1;

    const playerName = document.createElement("span");
    playerName.className = "dialogue-ranking-player";
    playerName.textContent = Utils.CleanWords(ranking.player);

    const score = document.createElement("span");
    score.className = "dialogue-ranking-score";
    score.textContent = `${ranking.score}점`;

    const date = document.createElement("span");
    date.className = "dialogue-ranking-date";
    date.textContent = FormatDate(ranking.date);

    item.append(rank, playerName, score, date);

    return item;
}

function CreateRankingContent({ title, message = "", rankings }) {
    const content = document.createElement("div");
    content.className = "dialogue-content";

    const titleElement = document.createElement("h2");
    titleElement.className = "dialogue-title";
    titleElement.textContent = title;

    const messageElement = document.createElement("p");
    messageElement.className = "dialogue-message";
    messageElement.textContent = message;

    const rankingList = document.createElement("div");
    rankingList.className = "dialogue-ranking-list";

    rankings.forEach((ranking, index) => {
        rankingList.append(
            CreateRankingItem(ranking, index)
        );
    });

    const buttonGroup = document.createElement("div");
    buttonGroup.className = "dialogue-buttons";

    const closeButton = CreateButton(
        "확인",
        "dialogue-button confirm-button",
        Hide
    );

    buttonGroup.append(closeButton);

    content.append(
        titleElement,
        messageElement,
        rankingList,
        buttonGroup
    );

    return {
        content,
        initialFocus: closeButton
    };
}

function Hide() {
    if (!dialogueLayer || !dialogueContainer) return;

    dialogueContainer.replaceChildren();
    dialogueLayer.hidden = true;
}

function ShowScoreSubmit({ title, message, score, confirmText, cancelText, onConfirm, onCancel }) {
    Hide();

    const { content, initialFocus } = CreateScoreSubmitContent({
        title,
        message,
        score,
        confirmText,
        cancelText,
        onConfirm,
        onCancel
    });

    dialogueContainer.append(content);
    dialogueLayer.hidden = false;

    initialFocus.focus();
}

function ShowConfirm({ title = "확인", message = "", confirmText = "확인", cancelText = "취소", onConfirm, onCancel }) {
    Hide();

    const { content, initialFocus } = CreateConfirmContent({
        title,
        message,
        confirmText,
        cancelText,
        onConfirm,
        onCancel
    });

    dialogueContainer.append(content);
    dialogueLayer.hidden = false;

    initialFocus.focus();
}

function ShowRanking({ title, message, rankings }) {
    Hide();

    const { content, initialFocus } = CreateRankingContent({ title, message, rankings });

    dialogueContainer.append(content);
    dialogueLayer.hidden = false;

    initialFocus.focus();
}

function Initialize() {
    dialogueLayer = document.querySelector("#dialogue-layer");
    dialogueContainer = document.querySelector(".dialogue-container");

    if (!dialogueLayer || !dialogueContainer) {
        throw new Error("DialogueUI: Required DOM elements not found.");
    }
}

const DialogueUI = {
    Initialize,
    ShowConfirm,
    ShowScoreSubmit,
    ShowRanking,
    Hide
};

export default DialogueUI;
