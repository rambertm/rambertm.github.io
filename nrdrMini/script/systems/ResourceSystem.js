import { Resources } from "../data/GameData.js";

const resources = Object.create(null);

function ValidateResourceId(resourceId) {
    if (
        typeof resourceId !== "string" ||
        !Object.values(Resources).includes(resourceId)
    ) {
        throw new Error(`[ResourceSystem] Invalid resource ID: ${resourceId}`);
    }
}

function ValidateAmount(amount) {
    if (!Number.isInteger(amount) || amount <= 0) {
        throw new Error(`[ResourceSystem] Amount must be a positive integer: ${amount}`);
    }
}

function AddResource(resourceId, amount = 1) {
    ValidateResourceId(resourceId);
    ValidateAmount(amount);

    resources[resourceId] = (resources[resourceId] ?? 0) + amount;

    return resources[resourceId];
}

function RemoveResource(resourceId, amount = 1) {
    ValidateResourceId(resourceId);
    ValidateAmount(amount);

    const currentCount = resources[resourceId] ?? 0;

    if (currentCount < amount) {
        return false;
    }

    const remainingCount = currentCount - amount;

    if (remainingCount === 0) {
        delete resources[resourceId];
    } else {
        resources[resourceId] = remainingCount;
    }

    return true;
}

function GetResourceCount(resourceId) {
    ValidateResourceId(resourceId);

    return resources[resourceId] ?? 0;
}

function HasResource(resourceId, amount = 1) {
    ValidateResourceId(resourceId);
    ValidateAmount(amount);

    return GetResourceCount(resourceId) >= amount;
}

function GetAllResources() {
    return { ...resources };
}

function ClearResources() {
    for (const resourceId of Object.keys(resources)) {
        delete resources[resourceId];
    }
}

const ResourceSystem = {
    AddResource,
    RemoveResource,
    GetResourceCount,
    HasResource,
    GetAllResources,
    ClearResources
};

export default ResourceSystem;