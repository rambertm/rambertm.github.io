import CanvasRenderer from "./CanvasRenderer.js";
import EnergyAuraEffect from "../Effects/EnergyAuraEffect.js";
import FireEffect from "../Effects/FireEffect.js";

let canvas = null;
let nextInstanceId = 0;

const activeEffects = new Map();

const EffectRegistry = {
    energyAura: EnergyAuraEffect,
    fireEffect: FireEffect,
};

function ClearAll() {
    for (const instanceId of [...activeEffects.keys()]) {
        Stop(instanceId);
    }
}

function Clear(vfxId) {
    for (const [instanceId, instance] of activeEffects) {
        if (instance.vfxId === vfxId) {
            Stop(instanceId);
        }
    }
}

function Play(vfxId, definition) {
    const EffectClass = EffectRegistry[definition.type];

    if (!EffectClass) {
        console.warn(`Unknown VFX type: ${definition.type}`);
        return;
    }

    const rect = canvas.getBoundingClientRect();

    const effect = new EffectClass({
        width: rect.width,
        height: rect.height,
        ...definition.options,
    });

    const instanceId = ++nextInstanceId;

    CanvasRenderer.RegisterEffect(effect);

    const fadeOut = definition.fadeOut ?? 0;
    const duration = definition.duration;

    const fadeOutTimer = setTimeout(() => {
        effect.StartFadeOut?.();
    }, duration - fadeOut);

    const stopTimer = setTimeout(() => {
        Stop(instanceId);
    }, duration);
    
    activeEffects.set(instanceId, {
        vfxId,
        effect,
        fadeOutTimer,
        stopTimer
    });

    return instanceId;
}

function Stop(instanceId) {
    const instance = activeEffects.get(instanceId);
    if (!instance) return;

    clearTimeout(instance.fadeOutTimer);
    clearTimeout(instance.stopTimer);
    CanvasRenderer.UnregisterEffect(instance.effect);
    instance.effect.Destroy?.();

    activeEffects.delete(instanceId);
}

function Initialize(canvasElement) {
    canvas = canvasElement;
}

const VFXManager = {
    Initialize,
    Play,
    Stop,
    Clear,
    ClearAll
};

export default VFXManager;