import AssetLoader from "../../systems/AssetLoader.js";

const ScreenVFXDefinitions = {
    hidden_jiraiya_entry: {
        type: "image",
        duration: 3000,
        fadeOut: 500,
        image: "hidden_jiraiya_entry",
    },
    hidden_jiraiya_fire: {
        type: "fireEffect",
        duration: 3000,
        fadeOut: 300,
        anchor: {
            targetId: "hidden_jiraiya_entry",
            anchorId: "lefthand"
        },
        options: {
            spriteSheet: AssetLoader.GetImage("sprite_fire1_64"),
            size: 128,
        },
    },
    hidden_jiraiya_aura: {
        type: "energyAura",
        duration: 3000,
        fadeOut: 300,
        anchor: {
            targetId: "hidden_jiraiya_entry",
            anchorId: "righthand"
        },
        options: {
            intensity: 1.0,
        },
    },

    hidden_hinata_slide: {
        type: "imageSlide",
        duration: 5000,
        fadeOut: 700,
        image: "hidden_hinata_entry",

        options: {
            startX: 0,
            endX: 0.5,
            y: 1,
            slideDuration: 1000,
            easePower: 3,
        }
    },

    hidden_hinata_drop: {
        type: "imageDrop",
        duration: 5000,
        fadeOut: 700,
        image: "hidden_hinata_entry",

        options: {
            x: 0.5,
            startY: 0,
            endY: 1.0,
            easePower: 2,
            dropDuration: 400,
        },
    }
};

export default ScreenVFXDefinitions;