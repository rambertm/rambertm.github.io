import { Units } from "../data/GameData.js";

let currentBGM = null;
const audioCache = new Map();

const Sounds = {
    STAGE_1: "./sounds/STAGE_1.mp3",
    STAGE_2: "./sounds/STAGE_2.mp3",
    STAGE_3: "./sounds/STAGE_3.mp3",
    STAGE_4: "./sounds/STAGE_4.mp3",
    STAGE_5: "./sounds/STAGE_5.mp3",
    STAGE_6: "./sounds/STAGE_6.mp3",
    STAGE_7: "./sounds/STAGE_7.mp3",
    STAGE_8: "./sounds/STAGE_8.mp3",
    STAGE_9: "./sounds/STAGE_9.mp3",
    STAGE_10: "./sounds/STAGE_10.mp3",
    STAGE_11: "./sounds/STAGE_11.mp3",
    STAGE_12: "./sounds/STAGE_12.mp3",
    STAGE_FINISH: "./sounds/STAGE_FINISH.mp3",
    CRAFT_SUCCESS: "./sounds/craft_success.mp3",
    BGM_1: "./sounds/BGM_1.mp3",
    TSUKUYOMI: "./sounds/infinite_tsukuyomi.mp3",
    WARNING: "./sounds/warning.ogg",
};

function PreloadAudioFile(src) {
    return new Promise(resolve => {
        const audio = new Audio();
        audio.preload = "auto";

        let settled = false;

        const timeoutId = setTimeout(() => {
            console.warn(`Audio preload timeout: ${src}`);
            finish(null);
        }, 10000);

        function finish(result) {
            if (settled) return;

            settled = true;
            clearTimeout(timeoutId);

            if (result) {
                audioCache.set(src, audio);
            }

            resolve(result);
        }

        audio.addEventListener("canplaythrough", () => {
            finish(audio);
        }, { once: true });

        audio.addEventListener("error", () => {
            console.warn(`Audio preload failed: ${src}`);
            finish(null);
        }, { once: true });

        audio.src = src;
        audio.load();
    });
}

async function PreloadAudio() {
    const soundPaths = [
        ...Object.values(Sounds),
        ...Object.values(Units)
            .map(unit => unit.entrySound)
            .filter(Boolean)
    ];

    const uniqueSoundPaths = [...new Set(soundPaths)];

    const promises = uniqueSoundPaths.map(PreloadAudioFile);

    await Promise.all(promises);
}

function Play(soundId) {
    const soundPath = Sounds[soundId];
    if (!soundPath) return;

    PlayPath(soundPath);
}

function PlayPath(soundPath) {
    const audio = audioCache.get(soundPath);
    if (!audio) return;

    const instance = audio.cloneNode();
    instance.play().catch(console.warn);
}

function PlayBGM(soundId) {
    const soundPath = Sounds[soundId];
    if (!soundPath) return;

    StopBGM();

    const audio = audioCache.get(soundPath);
    if (!audio) return;

    currentBGM = audio.cloneNode();
    currentBGM.loop = true;
    currentBGM.play().catch(console.warn);
}

function StopBGM() {
    if (!currentBGM) return;

    currentBGM.pause();
    currentBGM.currentTime = 0;
    currentBGM = null;
}

function PlayCraftResult(result) {
    if (!result.success) {
        return;
    }

    const entrySound = Units[result.targetId]?.entrySound;

    if (entrySound) {
        PlayPath(entrySound);
        return;
    }

    Play("CRAFT_SUCCESS");
}

function PlayResult(result) {
    if (!result) return;

    switch (result.type) {
        case "CRAFT":
            PlayCraftResult(result);
            break;
    }
}

const AudioManager = {
    PreloadAudio,
    Play,
    PlayBGM,
    StopBGM,
    PlayResult,
};

export default AudioManager;
