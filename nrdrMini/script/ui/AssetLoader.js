import { Units } from "../data/GameData.js";

const imageCache = new Map();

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
    ninja_exchange_podkun: "./images/gacha_chakra.png",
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

    ui_lumber_border: "./images/UI_lumber_border.png",
    ui_gold_border: "./images/UI_gold_border.png",
    ui_chakra_point: "./images/UI_chakrapoint.png",
    ui_infinitywisp: "./images/UI_infinitywisp.png",
};

async function PreloadImage(imageId, src) {
    return new Promise(resolve => {
        const image = new Image();

        image.onload = async () => {
            try {
                await image.decode();
            } catch {
                // 디코딩 실패 무시
            }

            imageCache.set(imageId, image);
            resolve(image);
        };

        image.onerror = () => {
            console.warn(`Image preload failed: ${src}`);
            resolve(null);
        };

        image.src = src;
    });
}

async function PreloadImages() {
    const imageEntries = Object.entries(Images);

    await Promise.all(
        imageEntries.map(([imageId, src]) => PreloadImage(imageId, src))
    );
}

function CreateImage(imageId) {
    const cachedImage = imageCache.get(imageId);

    return cachedImage ? cachedImage.cloneNode() : null;
}

function GetImageSrc(imageId) {
    return Images[imageId] ?? null;
}

const AssetLoader = {
    PreloadImages,
    CreateImage,
    GetImageSrc
};

export default AssetLoader;