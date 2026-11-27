import { RecipeMenus } from "../data/GameData.js";

function Open(unitId) {
    const recipes = RecipeMenus[unitId];

    if (!recipes || recipes.length === 0) return;
    console.log(recipes);
}

const RecipeUI = {
    Open
};

export default RecipeUI;