import { Units } from "../data/GameData.js";

const Sounds = {
    CRAFT_SUCCESS: "./sounds/craft_success.mp3",
};


function Play(soundId) {
    const soundPath = Sounds[soundId];
    if (!soundPath) return;

    PlayPath(soundPath);
}

function PlayPath(soundPath) {
    const audio = new Audio(soundPath);
    audio.play();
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
    Play,
    PlayResult,
};

export default AudioManager;
