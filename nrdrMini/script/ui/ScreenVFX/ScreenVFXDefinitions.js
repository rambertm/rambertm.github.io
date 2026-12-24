import AssetLoader from "../../systems/AssetLoader.js";

const ScreenVFXDefinitions = {
    rare_hinata_entry: {
        type: "image",
        duration: 700,
        fadeOut: 500,
        image: "rare_hinata_entry",
    },
    unique_hinata_entry: {
        type: "image",
        duration: 1000,
        fadeOut: 500,
        image: "unique_hinata_entry",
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
    epic_hinata_entry: {
        type: "image",
        duration: 3500,
        fadeOut: 500,
        image: "epic_hinata_entry",
    },
    epic_hinata_fire_righthand: {
        type: "fireEffect",
        duration: 3500,
        fadeOut: 500,
        anchor: {
            targetId: "epic_hinata_entry",
            anchorId: "righthand"
        },
        options: {
            spriteSheet: AssetLoader.GetImage("sprite_fire7_64"),
            size: 96,
            alpha: 0.3,
        },
    },
    epic_hinata_fire_lefthand: {
        type: "fireEffect",
        duration: 3500,
        fadeOut: 500,
        anchor: {
            targetId: "epic_hinata_entry",
            anchorId: "lefthand"
        },
        options: {
            spriteSheet: AssetLoader.GetImage("sprite_fire7_64"),
            size: 128,
            alpha: 0.2,
        },
    },
    infinity_hinata_entry: {
        type: "video",
        video: "infinity_hinata_entry"
    },

    rare_itachi_entry: {
        type: "image",
        duration: 700,
        fadeOut: 500,
        image: "rare_itachi_entry",
    },
    unique_itachi_entry: {
        type: "image",
        duration: 1000,
        fadeOut: 500,
        image: "unique_itachi_entry",
    },
    legend_itachi_entry: {
        type: "image",
        duration: 4500,
        fadeOut: 1000,
        image: "legend_itachi_entry",
    },
    infinity_itachi_entry: {
        type: "video",
        video: "infinity_itachi_entry"
    },

    hidden_jiraiya_entry: {
        type: "image",
        duration: 5000,
        fadeOut: 500,
        image: "hidden_jiraiya_entry",
    },
    hidden_jiraiya_fire: {
        type: "fireEffect",
        duration: 5000,
        fadeOut: 500,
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
        duration: 5000,
        fadeOut: 500,
        anchor: {
            targetId: "hidden_jiraiya_entry",
            anchorId: "righthand"
        }
    },

    test_drop: {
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