import { TextCommandTargets } from "../data/GameData.js";
import { Craft, Uncraft } from "../systems/RecipeSystem.js";
import { Sell } from "../systems/SellSystem.js";
import ExchangeSystem from "../systems/ExchangeSystem.js";
import GachaSystem from "../systems/GachaSystem.js";
import InfinityMaterialSystem from "../systems/InfinityMaterialSystem.js";
import MissionSystem from "../systems/MissionSystem.js";

const commandHandlers = {
    craft: (command) => Craft(command.targetId),
    uncraft: (command) => Uncraft(command.targetId),
    sell: (command) => Sell(command.targetId),
    exchange: (command) => ExchangeSystem.Exchange(command),
    gacha: (command) => GachaSystem.Gacha(command.targetId),
    buyInfinityMaterial: (command) => InfinityMaterialSystem.Buy(command.targetId),
    mission: (command) => MissionSystem.Start(command.targetId),
    statistic: (command) => GachaSystem.GetStatistics(command.targetId),
};

function Execute(command) {
    const handler = commandHandlers[command.action];

    if (!handler) return;

    return handler(command);
}

function ExecuteText(text) {
    const command = TextCommandTargets[text];

    if (!command) return;

    return Execute(command);
}

const CommandExecutor = {
    Execute,
    ExecuteText
};

export default CommandExecutor;
