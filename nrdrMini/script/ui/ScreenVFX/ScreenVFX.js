import { Units } from "../../data/GameData.js";
import ScreenVFXDefinitions from "./ScreenVFXDefinitions.js";
import AnchorDefinitions from "./AnchorDefinitions.js";
import CanvasRenderer from "./Core/CanvasRenderer.js";
import VFXManager from "./Core/VFXManager.js";
import ImageVFXManager from "./Core/ImageVFXManager.js";

let container = null;
let canvas = null;

function GetAnchorPosition(anchor) {
    const image = ImageVFXManager.GetAnchorImage(anchor);

    if (!image) {
        console.warn(
            `ScreenVFX: Target image not found: ${anchor.targetId}`
        );
        return null;
    }

    const anchorDefinition =
        AnchorDefinitions[anchor.targetId]?.[anchor.anchorId];

    if (!anchorDefinition) {
        console.warn(
            `ScreenVFX: Anchor not found: ${anchor.targetId}.${anchor.anchorId}`
        );
        return null;
    }

    const imageRect = image.getBoundingClientRect();
    const canvasRect = canvas.getBoundingClientRect();

    return {
        x: imageRect.left
            + imageRect.width * anchorDefinition.x
            - canvasRect.left,

        y: imageRect.top
            + imageRect.height * anchorDefinition.y
            - canvasRect.top,
    };
}

function Clear(vfxId) {
    ImageVFXManager.Clear(vfxId);
    VFXManager.Clear(vfxId);
}

async function Play(vfxIds) {
    const ids = Array.isArray(vfxIds) ? vfxIds : [vfxIds];

    for (const vfxId of ids) {
        const definition = ScreenVFXDefinitions[vfxId];

        if (!definition) {
            console.warn(`ScreenVFX: Definition not found: ${vfxId}`);
            continue;
        }

        switch (definition.type) {
            case "video":
                await ImageVFXManager.PlayVideo(vfxId, definition);
                break;
            case "image":
                await ImageVFXManager.PlayStaticImage(vfxId, definition);
                break;

            case "imageDrop":
            case "imageSlide":
                await ImageVFXManager.PlayDynamicImage(vfxId, definition);
                break;

            case "energyAura":
            case "fireEffect": {
                const position = GetAnchorPosition(definition.anchor);

                if (!position) continue;

                VFXManager.Play(vfxId, {
                    ...definition,
                    options: {
                        ...definition.options,
                        x: position.x,
                        y: position.y,
                    },
                });
                break;
            }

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

function Resize() {
    CanvasRenderer.Resize();
}

function Initialize() {
    container = document.querySelector("#screen-vfx-container");

    if (!container) {
        console.warn("ScreenVFX: Container not found.");
        return;
    }

    canvas = container.querySelector("#screen-vfx-canvas");

    CanvasRenderer.Initialize(canvas);
    VFXManager.Initialize(canvas);
    ImageVFXManager.Initialize(container);
}

const ScreenVFX = {
    Initialize,
    Play,
    Clear,
    PlayResult,
    Resize,
};

export default ScreenVFX;