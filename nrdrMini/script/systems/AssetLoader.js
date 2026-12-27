import { Units } from "../data/GameData.js";

const Images = {
    ...Object.fromEntries(
        Object.keys(Units).map(unitId => [
            unitId,
            `./images/${unitId}.png`
        ])
    ),

    podkun_exchange_normal_1: "./images/exchange_normal_1.png",
    podkun_exchange_magic_1: "./images/exchange_magic_1.png",
    podkun_exchange_normal_12: "./images/exchange_normal_12.png",
    podkun_exchange_magic_12: "./images/exchange_magic_12.png",
    podkun_exchange_normalMagic_half: "./images/exchange_normalMagic_half.png",
    podkun_exchange_chakra: "./images/exchange_chakra.png",
    podkun_exchange_lumber: "./images/exchange_lumber.png",

    ninja_gacha_normalMagic: "./images/gacha_normalMagic.png",
    ninja_gacha_rare: "./images/gacha_rare.png",
    ninja_gacha_unique: "./images/gacha_unique.png",
    ninja_gacha_chakra: "./images/gacha_chakra.png",
    ninja_exchange_podkun: "./images/UI_podkun.png",
    ninja_exchange_scroll: "./images/ninja_scroll_1.png",

    hokageHouse_mission_rankD: "./images/UI_hokageHouse_kakuzu.png",
    hokageHouse_mission_rankC: "./images/UI_hokageHouse_tobi.png",
    hokageHouse_mission_rankB: "./images/UI_hokageHouse_kisame.png",
    hokageHouse_mission_rankA: "./images/UI_hokageHouse_kabuto.png",
    hokageHouse_mission_rankS1: "./images/UI_hokageHouse_terumi.png",
    hokageHouse_mission_rankS2: "./images/UI_hokageHouse_hanabi.png",
    hokageHouse_mission_rankS3: "./images/UI_hokageHouse_nagato.png",
    hokageHouse_mission_rankS4: "./images/UI_hokageHouse_killera.png",
    kageSummit_mission_rankX1: "./images/UI_kageSummit_obito.png",
    kageSummit_mission_rankX2: "./images/UI_kageSummit_danzo.png",
    kageSummit_mission_rankX3: "./images/UI_kageSummit_kisame.png",
    kageSummit_mission_rankX4: "./images/UI_kageSummit_momoshiki.png",
    kageSummit_mission_rankX5: "./images/UI_kageSummit_kinshiki.png",
    kageSummit_mission_rankX6: "./images/UI_kageSummit_madara.png",

    commandMenu_sell: "./images/UI_sell.png",
    commandMenu_uncraft: "./images/UI_uncraft.png",
    commandMenu_gacha: "./images/UI_random.png",

    ui_lumber_border: "./images/UI_lumber_border.png",
    ui_gold_border: "./images/UI_gold_border.png",
    ui_chakra_point: "./images/UI_chakrapoint.png",
    ui_infinitywisp: "./images/UI_infinitywisp.png",

    rare_hinata_entry: "./images/rare_hinata_entry.png",
    unique_hinata_entry: "./images/unique_hinata_entry.png",
    hidden_hinata_entry: "./images/hidden_hinata_entry.png",
    epic_hinata_entry: "./images/epic_hinata_entry.png",

    rare_itachi_entry: "./images/rare_itachi_entry.png",
    unique_itachi_entry: "./images/unique_itachi_entry.png",
    legend_itachi_entry: "./images/legend_itachi_entry.png",

    hidden_jiraiya_entry: "./images/hidden_jiraiya_entry.png",
    //epic_jiraiya_entry: "./images/epic_jiraiya_entry.png",

    sprite_fire1_64: "./images/sprite/fire1_64.png",
    sprite_fire7_64: "./images/sprite/fire7_64.png",
};

const Videos = {
    infinity_hinata_entry: "./videos/infinity_hinata_entry.mp4",
    infinity_itachi_entry: "./videos/infinity_itachi_entry.mp4",
};

async function PreloadImages(onProgress) {
    await Promise.all(
        Object.values(Images).map(async src => {
            const image = new Image();
            image.src = src;

            try {
                await image.decode();
                onProgress?.();
            } catch {
                console.warn(`Image preload failed: ${src}`);
            }
        })
    );
}

async function PreloadVideos(onProgress) {
    await Promise.all(
        Object.values(Videos).map(src => {
            return new Promise(resolve => {
                const video = document.createElement("video");

                video.preload = "auto";
                video.muted = true;
                video.playsInline = true;

                const Complete = () => {
                    onProgress?.();
                    resolve();
                };

                video.addEventListener("loadeddata", Complete, { once: true });

                video.addEventListener("error", () => {
                    console.warn(`AssetLoader: Video preload failed: ${src}`);
                    Complete();
                }, { once: true });

                video.src = src;
                video.load();
            });
        })
    );
}

function GetImageCount() {
    return Object.keys(Images).length;
}

function GetVideoCount() {
    return Object.keys(Videos).length;
}

function GetVideoSrc(videoId) {
    return Videos[videoId] ?? null;
}

function GetImageSrc(imageId) {
    return Images[imageId] ?? null;
}

function GetImage(imageId) {
    const src = GetImageSrc(imageId);

    if (!src) {
        console.warn(`Unknown image ID: ${imageId}`);
        return null;
    }

    const image = new Image();
    image.src = src;

    return image;
}

const AssetLoader = {
    GetImageCount,
    GetVideoCount,
    PreloadImages,
    PreloadVideos,
    GetImageSrc,
    GetImage,
    GetVideoSrc
};

export default AssetLoader;