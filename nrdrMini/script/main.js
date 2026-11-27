import InputController from "./ui/InputController.js";
import InventoryUI from "./ui/InventoryUI.js";
import CommandUI from "./ui/CommandUI.js";
import ResourceUI from "./ui/ResourceUI.js";
import TooltipUI from "./ui/TooltipUI.js";
import { StartGame } from "./systems/GameFlowSystem.js";

InputController.Initialize();
InventoryUI.Initialize();
CommandUI.Initialize();
ResourceUI.Initialize();
TooltipUI.Initialize();

StartGame();