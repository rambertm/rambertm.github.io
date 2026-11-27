import { Resources } from "../data/GameData.js";

const resourceElements = new Map();

function UpdateResourceDisplay(resourceId, count) {
    const element = resourceElements.get(resourceId);

    if (!element) return;

    element.textContent = count;
}

function Initialize() {
    resourceElements.clear();

     const podkunEntry = document.querySelector(
        '.action-entry[data-action-id="podkun"]'
    );

    if (podkunEntry) {
        resourceElements.set(
            Resources.PODKUN,
            podkunEntry.querySelector(".resource-count")
        );
    }

    const entries = document.querySelectorAll(".resource-entry");

    for (const entry of entries) {
        const resourceId = entry.dataset.resourceId;
        const countElement = entry.querySelector(".resource-count");

        resourceElements.set(resourceId, countElement);
    }
}

function ApplyChanges(resourceChanges) {
    for (const change of resourceChanges) {
        UpdateResourceDisplay(change.resourceId, change.count);
    }
}

const ResourceUI = {
    Initialize,
    ApplyChanges
};

export default ResourceUI;