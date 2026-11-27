import { Units, ActionMenus } from "../data/GameData.js";
import CommandExecutor from "./CommandExecutor.js";
import Inventory from "../systems/Inventory.js";
import CommandUI from "./CommandUI.js";
import InventoryUI from "./InventoryUI.js";
import ResourceUI from "./ResourceUI.js";

let selectedUnitId = null;

function ClearSelection() {
    selectedUnitId = null;
    CommandUI.Clear();
}

function RefreshSelection() {
    if (!selectedUnitId) return;

    if (Inventory.GetCount(selectedUnitId) <= 0) {
        ClearSelection();
    }
}

function CreateRecipeCommands(unitId) {
    const recipes = Units[unitId].recipeMenu;

    if (!recipes) return [];

    return recipes.map(recipe => {
        const targetUnit = Units[recipe.target];

        return {
            id: `craft_${recipe.target}`,
            action: "craft",
            targetId: recipe.target,
            icon: `./images/${recipe.target}.png`,
            label: targetUnit.name,
            shortcut: recipe.shortcut,
        };
    });
}

function HandleExecutionResult(result) {
    if (!result) return;

    InventoryUI.ApplyChanges(result.inventoryChanges);
    ResourceUI.ApplyChanges(result.resourceChanges);
}

function HandleCommandClick(event) {
    const slot = event.target.closest(".command-slot");

    if (!slot || !event.currentTarget.contains(slot)) {
        return;
    }

    const key = slot.dataset.key;
    const command = CommandUI.GetCommandByKey(key);

    if (!command) return;

    const result = CommandExecutor.Execute(command);

    HandleExecutionResult(result);
    RefreshSelection();
}

function HandleActionClick(event) {
    const actionEntry = event.target.closest(".action-entry");

    if (!actionEntry || !event.currentTarget.contains(actionEntry)) {
        return;
    }

    const actionId = actionEntry.dataset.actionId;
    const commands = ActionMenus[actionId] ?? [];

    selectedUnitId = null;
    CommandUI.SetCommands(commands);
}

function HandleInventoryClick(event) {
    const unitEntry = event.target.closest(".unit-entry");

    if (!unitEntry || !event.currentTarget.contains(unitEntry)) {
        return;
    }

    const unitId = unitEntry.dataset.unitId;
    selectedUnitId = unitId;
    
    const commands = CreateRecipeCommands(unitId);

    CommandUI.SetCommands(commands);
}

function Initialize() {
    const commandPanel = document.querySelector(".command-panel");
    const inventoryPanel = document.querySelector(".inventory-area");
    //const normalPanel = document.querySelector(".normal-magic-panel");
    const actionPanel = document.querySelector(".action-panel");

    commandPanel.addEventListener("click", HandleCommandClick);
    inventoryPanel.addEventListener("click", HandleInventoryClick);
    actionPanel.addEventListener("click", HandleActionClick);
}

const InputController = {
    Initialize
};

export default InputController;