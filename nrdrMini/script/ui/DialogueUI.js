let dialogueLayer;
let dialogueContainer;

function Initialize() {
    dialogueLayer = document.querySelector("#dialogue-layer");
    dialogueContainer = document.querySelector(".dialogue-container");
    
    if (!dialogueLayer || !dialogueContainer) {
        throw new Error("DialogueUI: Required DOM elements not found.");
    }
}

function CreateButton(text, className, onClick) {
    const button = document.createElement("button");

    button.type = "button";
    button.className = className;
    button.textContent = text;
    button.addEventListener("click", onClick);

    return button;
}

function CreateConfirmContent({
    title,
    message,
    confirmText,
    cancelText,
    onConfirm,
    onCancel
}) {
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

function ShowConfirm({
    title = "확인",
    message = "",
    confirmText = "확인",
    cancelText = "취소",
    onConfirm,
    onCancel
}) {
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

function Hide() {
    if (!dialogueLayer || !dialogueContainer) return;

    dialogueContainer.replaceChildren();
    dialogueLayer.hidden = true;
}

const DialogueUI = {
    Initialize,
    ShowConfirm,
    Hide
};

export default DialogueUI;