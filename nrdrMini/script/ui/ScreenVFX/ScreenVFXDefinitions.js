import AssetLoader from "../../systems/AssetLoader.js";

const ScreenVFXDefinitions = {
    epic_jiraiya_entry: {
        type: "image",
        duration: 7000,
        image: "magic_jiraiya_entry",
    },
    epic_jiraiya_aura: {
        type: "energyAura",
        duration: 7000,

        options: {
            x: 0.3,
            y: 0.6,
            intensity: 2.0,
        },
    },
    epic_jiraiya_fire: {
        type: "fire_orange_1",
        duration: 7000,
        options: {
            spriteSheet: AssetLoader.GetImage("sprite_fire1_64"),
            x: 0.3,
            y: 0.6,
            size: 128,
        },
    },
};

export default ScreenVFXDefinitions;