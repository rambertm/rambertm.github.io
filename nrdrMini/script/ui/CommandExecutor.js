import { TextCommandTargets, GameModes } from "../data/GameData.js";

import RecipeSystem from "../systems/RecipeSystem.js";
import SellSystem from "../systems/SellSystem.js";
import ExchangeSystem from "../systems/ExchangeSystem.js";
import GachaSystem from "../systems/GachaSystem.js";
import InfinityMaterialSystem from "../systems/InfinityMaterialSystem.js";
import MissionSystem from "../systems/MissionSystem.js";

const ModePermissions = {
    [GameModes.STAGE]: {
        craft: true,
        uncraft: true,
        sell: true,
        exchange: true,
        gacha: true,
        buyInfinityMaterial: true,
        mission: true,
        statistic: true,
    },

    [GameModes.QUIZ]: {
        craft: true,
        uncraft: true,
        sell: false,
        exchange: false,
        gacha: false,
        buyInfinityMaterial: false,
        mission: false,
        statistic: false,
    },
};

const commandHandlers = {
    craft: (command) => RecipeSystem.Craft(command.targetId),
    uncraft: (command) => RecipeSystem.Uncraft(command.targetId),
    sell: (command) => SellSystem.Sell(command.targetId),
    exchange: (command) => ExchangeSystem.Exchange(command),
    gacha: (command) => GachaSystem.Gacha(command.targetId),
    buyInfinityMaterial: (command) => InfinityMaterialSystem.Buy(command.targetId),
    mission: (command) => MissionSystem.Start(command.targetId),
    statistic: (command) => GachaSystem.GetStatistics(command.targetId),
};

let currentGameMode = null;

function IsCommandAllowed(action) {
    return ModePermissions[currentGameMode][action] === true;
}

function Execute(command) {
    if (!command) return;

    const handler = commandHandlers[command.action];

    if (!handler) return;

    if (!IsCommandAllowed(command.action)) {
        return {
            success: false,
            type: "COMMAND",
            reason: "UNAVAILABLE_IN_MODE",
        };
    }

    return handler(command);
}

function ExecuteText(text) {
    const command = TextCommandTargets[text];

    if (!command) return;

    return Execute(command);
}

function Initialize(gameMode) {
    if (!ModePermissions[gameMode]) {
        throw new Error(`Invalid game mode: ${gameMode}`);
    }

    currentGameMode = gameMode;
}

const CommandExecutor = {
    Initialize,
    Execute,
    ExecuteText,
};

export default CommandExecutor;