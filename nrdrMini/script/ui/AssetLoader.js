import { Units } from "../data/GameData.js";

function PreloadImage(src) {
    return new Promise(resolve => {
        const image = new Image();

        image.onload = () => resolve(image);
        image.onerror = () => {
            console.warn(`Image preload failed: ${src}`);
            resolve(null);
        };

        image.src = src;
    });
}

async function PreloadImages() {
    const imagePaths = Object.keys(Units).map(
        unitId => `./images/${unitId}.png`
    );

    await Promise.all(imagePaths.map(PreloadImage));
}

const AssetLoader = {
    PreloadImages
};

export default AssetLoader;
