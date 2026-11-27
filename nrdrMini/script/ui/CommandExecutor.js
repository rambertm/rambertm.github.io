import { Craft, Uncraft } from "../systems/RecipeSystem.js";
import { Sell } from "../systems/SellSystem.js";
import { Exchange } from "../systems/ExchangeSystem.js";
import { Gacha } from  "../systems/GachaSystem.js";

const commandHandlers = {
    craft: (command) => Craft(command.targetId),
    uncraft: (command) => Uncraft(command.targetId),
    sell: (command) => Sell(command.targetId),
    exchange: (command) => Exchange(command),
    gacha: (command) => Gacha(command.targetId),
};

function Execute(command) {
    const handler = commandHandlers[command.action];

    if (!handler) return;

    return handler(command);
}

const CommandExecutor = {
    Execute
};

export default CommandExecutor;