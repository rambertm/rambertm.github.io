let canvas = null;
let ctx = null;

let animationId = null;
let lastFrameTime = 0;

const effects = new Set();

function Resize() {
    if (!canvas) return;

    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function Render(time) {
    if (effects.size === 0) {
        Stop();
        return;
    }

    const deltaTime = lastFrameTime === 0
        ? 0
        : (time - lastFrameTime) / 1000;

    lastFrameTime = time;

    const rect = canvas.getBoundingClientRect();

    ctx.clearRect(0, 0, rect.width, rect.height);

    for (const effect of effects) {
        effect.Update?.(deltaTime);
        effect.Draw?.(ctx, time);
    }

    animationId = requestAnimationFrame(Render);
}

function Start() {
    if (animationId !== null) return;

    lastFrameTime = 0;
    animationId = requestAnimationFrame(Render);
}

function Stop() {
    if (animationId !== null) {
        cancelAnimationFrame(animationId);
        animationId = null;
    }

    lastFrameTime = 0;

    if (ctx && canvas) {
        const rect = canvas.getBoundingClientRect();
        ctx.clearRect(0, 0, rect.width, rect.height);
    }
}

function RegisterEffect(effect) {
    if (!effect) return;

    effects.add(effect);
    Start();
}

function UnregisterEffect(effect) {
    effects.delete(effect);

    if (effects.size === 0) {
        Stop();
    }
}

function ClearEffects() {
    effects.clear();
    Stop();
}

function Initialize(canvasElement) {
    canvas = canvasElement;
    ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;

    Resize();

    window.addEventListener("resize", Resize);
}

const CanvasRenderer = {
    Initialize,
    Resize,
    RegisterEffect,
    UnregisterEffect,
    ClearEffects,
};

export default CanvasRenderer;