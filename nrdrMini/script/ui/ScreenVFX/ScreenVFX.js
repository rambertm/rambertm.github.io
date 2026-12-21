import { Units } from "../../data/GameData.js";
import AssetLoader from "../../systems/AssetLoader.js";
import ScreenVFXDefinitions from "./ScreenVFXDefinitions.js";
import CanvasRenderer from "./Core/CanvasRenderer.js";
import VFXManager from "./Core/VFXManager.js";

let container = null;

let currentElement = null;
let currentTimeout = null;

function Clear() {
    if (currentTimeout !== null) {
        clearTimeout(currentTimeout);
        currentTimeout = null;
    }

    currentElement?.remove();
    currentElement = null;
}

function PlayImage(definition) {
    const image = AssetLoader.GetImage(definition.image);

    image.className = "screen-vfx-image";
    image.alt = "";

    container.appendChild(image);
    currentElement = image;

    currentTimeout = setTimeout(() => {
        Clear();
    }, definition.duration);
}

function Play(vfxIds) {
    const ids = Array.isArray(vfxIds) ? vfxIds : [vfxIds];

    for (const vfxId of ids) {
        const definition = ScreenVFXDefinitions[vfxId];

        if (!definition) {
            console.warn(`ScreenVFX: Definition not found: ${vfxId}`);
            continue;
        }

        switch (definition.type) {
            case "image":
                PlayImage(definition);
                break;

            case "energyAura":
            case "fire_orange_1":
                VFXManager.Play(vfxId, definition);
                break;

            default:
                console.warn(`ScreenVFX: Unsupported type: ${definition.type}`);
        }
    }
}

function PlayCraftResult(result) {
    if (!result.success) return;

    const entryVFX = Units[result.targetId]?.entryVFX;

    if (entryVFX) {
        Play(entryVFX);
    }
}

function PlayResult(result) {
    if (!result) return;

    switch (result.type) {
        case "CRAFT":
            PlayCraftResult(result);
            break;
    }
}

function Initialize() {
    container = document.querySelector("#screen-vfx-container");

    if (!container) {
        console.warn("ScreenVFX: Container not found.");
        return;
    }

    const canvas = container.querySelector("#screen-vfx-canvas");

    CanvasRenderer.Initialize(canvas);
    VFXManager.Initialize(canvas);

    Clear();
}

const ScreenVFX = {
    Initialize,
    Play,
    Clear,
    PlayResult,
};

export default ScreenVFX;