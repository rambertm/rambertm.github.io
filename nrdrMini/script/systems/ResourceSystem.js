import { Resources } from "../data/GameData.js";

// 내부 자원 데이터
const resources = Object.create(null);

// 자원 ID 유효성 검사
function ValidateResourceId(resourceId) {
    if (
        typeof resourceId !== "string" ||
        !Object.values(Resources).includes(resourceId)
    ) {
        throw new Error(`[ResourceSystem] Invalid resource ID: ${resourceId}`);
    }
}

// 수량 유효성 검사
function ValidateAmount(amount) {
    if (!Number.isInteger(amount) || amount <= 0) {
        throw new Error(`[ResourceSystem] Amount must be a positive integer: ${amount}`);
    }
}

// 자원 추가
export function AddResource(resourceId, amount = 1) {
    ValidateResourceId(resourceId);
    ValidateAmount(amount);

    resources[resourceId] = (resources[resourceId] ?? 0) + amount;

    return resources[resourceId];
}

// 자원 제거
export function RemoveResource(resourceId, amount = 1) {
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

// 자원 보유량 조회
export function GetResourceCount(resourceId) {
    ValidateResourceId(resourceId);

    return resources[resourceId] ?? 0;
}

// 지정 수량 이상 보유 여부
export function HasResource(resourceId, amount = 1) {
    ValidateResourceId(resourceId);
    ValidateAmount(amount);

    return GetResourceCount(resourceId) >= amount;
}

// 전체 자원 조회
export function GetAllResources() {
    return { ...resources };
}

// 전체 자원 초기화
export function ClearResources() {
    for (const resourceId of Object.keys(resources)) {
        delete resources[resourceId];
    }
}
