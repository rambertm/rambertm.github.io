
import AssetLoader from "../../../systems/AssetLoader.js";

let container = null;
let animationId = null;
let lastFrameTime = 0;

let nextInstanceId = 0;

const activeEffects = new Map();
const imageElements = new Map();
const videoElements = new Map();
const timers = new Map();
const playTokens = new Map();

class ImageEffect {
    constructor(image, definition, containerWidth, containerHeight) {
        this.image = image;
        this.definition = definition;

        this.duration = definition.duration ?? 3000;
        this.fadeOut = Math.min(
            definition.fadeOut ?? 0,
            this.duration
        );

        this.elapsedTime = 0;
        this.alpha = 1;

        this.options = definition.options ?? {};

        this.containerWidth = containerWidth;
        this.containerHeight = containerHeight;

        this.type = definition.type;

        this.Initialize();
    }

    Initialize() {
        const options = this.options;
        const maxHeight = this.containerHeight;
        const scale = Math.min(1, maxHeight / this.image.naturalHeight);
        
        this.image.style.position = "absolute";
        this.image.style.opacity = "1";
        this.image.style.willChange = "transform, opacity";

        this.width = this.image.naturalWidth * scale;
        this.height = this.image.naturalHeight * scale;

        this.x = (options.x ?? 0.5) * this.containerWidth;
        this.y = (options.y ?? 0.5) * this.containerHeight;

        this.easePower = options.easePower ?? 3;

        this.image.style.left = "0";
        this.image.style.top = "0";
        this.image.style.width = `${this.width}px`;
        this.image.style.height = `${this.height}px`;

        switch (this.type) {
            case "imageSlide":
                case "imageSlide":
                this.startX = (options.startX ?? 0) * this.containerWidth - this.width / 2;
                this.endX = (options.endX ?? 0.5) * this.containerWidth;
                this.y = (options.y ?? 1) * this.containerHeight - this.height / 2;
                break;

            case "imageDrop":
                    this.x = (options.x ?? 0.5) * this.containerWidth;
                    this.startY = (options.startY ?? 0) * this.containerHeight - this.height / 2;
                    this.endY = (options.endY ?? 1.0) * this.containerHeight - this.height / 2;
                    this.dropDuration = options.dropDuration ?? 700;
                break;
        }

        this.RenderPosition();
    }

    Update(deltaTime) {
        this.elapsedTime += deltaTime * 1000;

        switch (this.type) {
            case "imageSlide":
                this.UpdateSlide();
                break;

            case "imageDrop":
                this.UpdateDrop();
                break;
        }

        this.UpdateFadeOut();
    }

    UpdateSlide() {
        const duration = this.options.slideDuration ?? 1000;

        const progress = Math.min(1, this.elapsedTime / duration);
        const eased = 1 - Math.pow(1 - progress, 3);

        this.x = this.startX + (this.endX - this.startX) * eased;

        this.RenderPosition();
    }

    UpdateDrop() {
        const progress = Math.min(1, this.elapsedTime / this.dropDuration);
        const eased = Math.pow(progress, this.easePower);

        this.y = this.startY + (this.endY - this.startY) * eased;

        this.RenderPosition();
    }

    UpdateFadeOut() {
        if (this.fadeOut <= 0) return;

        const fadeStart = this.duration - this.fadeOut;

        if (this.elapsedTime < fadeStart) return;

        const progress = Math.min(
            1,
            (this.elapsedTime - fadeStart) / this.fadeOut
        );

        this.alpha = 1 - progress;
        this.image.style.opacity = this.alpha;
    }

    RenderPosition() {
        this.image.style.transform =
            `translate(${this.x - this.width / 2}px, ${this.y - this.height / 2}px)`;
    }

    IsFinished() {
        return this.elapsedTime >= this.duration;
    }

    Destroy() {
        this.image.remove();
        this.image = null;
    }
}

function CreatePlayToken(vfxId) {
    const token = (playTokens.get(vfxId) ?? 0) + 1;
    playTokens.set(vfxId, token);
    return token;
}

function IsValidPlayToken(vfxId, token) {
    return playTokens.get(vfxId) === token;
}

function Render(time) {
    const deltaTime = lastFrameTime === 0
        ? 0
        : (time - lastFrameTime) / 1000;

    lastFrameTime = time;

    for (const [instanceId, instance] of activeEffects) {
        instance.effect.Update(deltaTime);

        if (instance.effect.IsFinished()) {
            Stop(instanceId);
        }
    }

    if (activeEffects.size > 0) {
        animationId = requestAnimationFrame(Render);
    } else {
        Stop();
    }
}

function Start() {
    if (animationId !== null) return;

    lastFrameTime = 0;
    animationId = requestAnimationFrame(Render);
}

function Stop(instanceId = null) {
    if (instanceId !== null) {
        const instance = activeEffects.get(instanceId);

        if (!instance) return;

        instance.effect.Destroy();
        activeEffects.delete(instanceId);

        if (activeEffects.size === 0) {
            Stop();
        }

        return;
    }

    if (animationId !== null) {
        cancelAnimationFrame(animationId);
    }

    animationId = null;
    lastFrameTime = 0;
}

function GetAnchorImage(anchor) {
    return imageElements.get(anchor.targetId);
}

function FadeOutImage(image, duration) {
    image.style.transition = `opacity ${duration}ms linear`;
    image.style.opacity = "0";
}

function RemoveVideo(vfxId, targetVideo = null) {
    const video = videoElements.get(vfxId);

    if (!video || (targetVideo && video !== targetVideo)) return;

    video.pause();
    video.removeAttribute("src");
    video.load();
    video.remove();

    videoElements.delete(vfxId);
}

async function PlayVideo(vfxId, definition) {
    Clear(vfxId);
    const video = document.createElement("video");

    video.className = "screen-vfx-video";
    video.src = AssetLoader.GetVideoSrc(definition.video);
    video.autoplay = true;
    video.muted = true;
    video.playsInline = true;
    video.loop = false;

    video.addEventListener("ended", () => {
        RemoveVideo(vfxId, video);
    }, { once: true });

    videoElements.set(vfxId, video);
    container.appendChild(video);

    try {
        await video.play();
    } catch {
        RemoveVideo(vfxId, video);
        console.warn(`ImageVFXManager: Video playback failed: ${vfxId}`);
        return null;
    }

    return video;
}

async function PlayStaticImage(vfxId, definition) {
    Clear(vfxId);

    const token = CreatePlayToken(vfxId);

    const image = AssetLoader.GetImage(definition.image);

    if (!image) {
        console.warn(`ScreenVFX: Image not found: ${definition.image}`);
        return null;
    }

    image.className = "screen-vfx-image";
    image.dataset.vfxImageId = vfxId;
    image.alt = "";

    container.appendChild(image);

    try {
        await image.decode();
    } catch {
        image.remove();
        console.warn(`ScreenVFX: Failed to decode image: ${definition.image}`);
        return null;
    }

    if (!IsValidPlayToken(vfxId, token)) {
        image.remove();
        return null;
    }

    imageElements.set(vfxId, image);

    let fadeOutTimer = null;

    if (definition.fadeOut > 0) {
        fadeOutTimer = setTimeout(() => {
            FadeOutImage(image, definition.fadeOut);
        }, definition.duration - definition.fadeOut);
    }

    const timeout = setTimeout(() => {
        Clear(vfxId);
    }, definition.duration);

    timers.set(vfxId, {timeout, fadeOutTimer});

    return image;
}

async function PlayDynamicImage(vfxId, definition) {
    const image = AssetLoader.GetImage(definition.image);

    if (!image) {
        console.warn(`ImageVFXManager: Image not found: ${definition.image}`);
        return null;
    }

    try {
        await image.decode();
    } catch {
        console.warn(`ImageVFXManager: Failed to decode: ${definition.image}`);
        return null;
    }

    const rect = container.getBoundingClientRect();

    const effect = new ImageEffect(
        image,
        definition,
        rect.width,
        rect.height
    );

    const instanceId = ++nextInstanceId;

    container.appendChild(image);

    activeEffects.set(instanceId, {
        vfxId,
        effect,
    });

    Start();

    return instanceId;
}

function Clear(vfxId) {
    const vfxTimers = timers.get(vfxId);

    if (vfxTimers) {
        clearTimeout(vfxTimers.timeout);
        clearTimeout(vfxTimers.fadeOutTimer);
        timers.delete(vfxId);
    }

    const image = imageElements.get(vfxId);

    if (image) {
        image.remove();
        imageElements.delete(vfxId);
    }

    RemoveVideo(vfxId);

    for (const [instanceId, instance] of activeEffects) {
        if (instance.vfxId === vfxId) {
            Stop(instanceId);
        }
    }
}

function ClearAll() {
    const vfxIds = new Set([
        ...imageElements.keys(),
        ...timers.keys(),
        ...[...activeEffects.values()].map(instance => instance.vfxId),
    ]);

    for (const vfxId of vfxIds) {
        Clear(vfxId);
    }
}

function Initialize(element) {
    container = element;

    if (!container) {
        console.warn("ImageVFXManager: Container not found.");
        return;
    }

    ClearAll();
}

const ImageVFXManager = {
    Initialize,
    PlayVideo,
    PlayDynamicImage,
    PlayStaticImage,
    GetAnchorImage,
    Stop,
    Clear,
    ClearAll,
};

export default ImageVFXManager;