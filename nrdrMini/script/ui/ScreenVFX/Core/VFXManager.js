import CanvasRenderer from "./CanvasRenderer.js";
import EnergyAuraEffect from "../Effects/EnergyAuraEffect.js";
import FireEffect from "../Effects/FireEffect.js";

let canvas = null;
let nextInstanceId = 0;

const activeEffects = new Map();

const EffectRegistry = {
    energyAura: EnergyAuraEffect,
    fire_orange_1: FireEffect,
};

function Clear() {
    for (const vfxId of [...activeEffects.keys()]) {
        Stop(vfxId);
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

    const timeout = setTimeout(() => {
        Stop(instanceId);
    }, definition.duration);

    activeEffects.set(instanceId, {
        vfxId,
        effect,
        timeout,
    });

    return instanceId;
}

function Stop(instanceId) {
    const instance = activeEffects.get(instanceId);
    if (!instance) return;

    clearTimeout(instance.timeout);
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
};

export default VFXManager;