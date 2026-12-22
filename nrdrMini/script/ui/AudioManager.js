import { Units } from "../data/GameData.js";

let audioContext = null;
let currentBGM = null;
let activeHTMLAudioCount = 0;
let bgmVolume = 1;
let isBGMducked = false;

const soundBuffers = new Map();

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

const WEB_AUDIO_SOUNDS = new Set([
    "CRAFT_SUCCESS",
    "WARNING",
]);

function SetBGMVolume(volume) {
    bgmVolume = volume;

    if (currentBGM && !isBGMducked) {
        currentBGM.volume = bgmVolume;
    }
}

function DuckBGM() {
    if (!currentBGM || isBGMducked) return;

    isBGMducked = true;
    currentBGM.volume = 0;
}

function RestoreBGM() {
    if (!currentBGM || !isBGMducked) return;

    isBGMducked = false;
    currentBGM.volume = bgmVolume;
}

// --------------------------------------------------
// Web Audio API
// --------------------------------------------------

function InitializeAudioContext() {
    if (!audioContext) {
        audioContext = new AudioContext();
    }

    return audioContext;
}

async function ResumeAudioContext() {
    const context = InitializeAudioContext();

    if (context.state === "suspended") {
        await context.resume();
    }
}

async function PreloadWebAudio(soundId) {
    const src = Sounds[soundId];
    if (!src) return;

    try {
        const response = await fetch(src);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const arrayBuffer = await response.arrayBuffer();
        const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);

        soundBuffers.set(soundId, audioBuffer);
    } catch (error) {
        console.warn(`Web Audio preload failed: ${soundId}`, error);
    }
}

async function PreloadAudio() {
    InitializeAudioContext();

    await Promise.all(
        [...WEB_AUDIO_SOUNDS].map(PreloadWebAudio)
    );
}

function PlayWebAudio(soundId) {
    const audioBuffer = soundBuffers.get(soundId);
    if (!audioBuffer || !audioContext) return;

    if (audioContext.state !== "running") {
        console.warn(`AudioContext is not running: ${audioContext.state}`);
        return;
    }

    const source = audioContext.createBufferSource();

    source.buffer = audioBuffer;
    source.connect(audioContext.destination);
    source.start(0);
}

// --------------------------------------------------
// HTMLAudioElement
// --------------------------------------------------

function PlayPath(soundPath) {
    if (!soundPath) return;

    const audio = new Audio(soundPath);

    activeHTMLAudioCount++;
    DuckBGM();

    let finished = false;

    function Finish() {
        if (finished) return;
        finished = true;

        activeHTMLAudioCount--;

        if (activeHTMLAudioCount === 0) {
            RestoreBGM();
        }
    }

    audio.addEventListener("ended", Finish, { once: true });
    audio.addEventListener("error", Finish, { once: true });

    audio.play().catch(error => {
        console.warn(`Audio playback failed: ${soundPath}`, error);
        Finish();
    });
}

function PlayHTMLAudio(soundId) {
    const soundPath = Sounds[soundId];
    if (!soundPath) return;

    PlayPath(soundPath);
}

// --------------------------------------------------
// Public API
// --------------------------------------------------

function PlayBGM(soundId) {
    const soundPath = Sounds[soundId];
    if (!soundPath) return;

    StopBGM();

    currentBGM = new Audio(soundPath);
    currentBGM.loop = true;
    currentBGM.volume = isBGMducked ? 0 : bgmVolume;

    currentBGM.play().catch(error => {
        console.warn(`BGM playback failed: ${soundPath}`, error);
    });
}

function StopBGM() {
    if (!currentBGM) return;

    currentBGM.pause();
    currentBGM.currentTime = 0;
    currentBGM = null;
}

function Play(soundId) {
    if (WEB_AUDIO_SOUNDS.has(soundId)) {
        PlayWebAudio(soundId);
        return;
    }

    PlayHTMLAudio(soundId);
}

function PlayCraftResult(result) {
    if (!result.success) return;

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
    ResumeAudioContext,
    Play,
    PlayBGM,
    StopBGM,
    PlayResult,
};

export default AudioManager;