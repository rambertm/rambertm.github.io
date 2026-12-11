import { Units } from "../data/GameData.js";

// 내부 인벤토리 데이터
const inventory = Object.create(null);

// 유닛 ID 유효성 검사
function ValidateUnitId(unitId) {
    if (typeof unitId !== "string" || !Object.hasOwn(Units, unitId)) {
        throw new Error(`[Inventory] Invalid unit ID: ${unitId}`);
    }
}

// 수량 유효성 검사
function ValidateAmount(amount) {
    if (!Number.isInteger(amount) || amount <= 0) {
        throw new Error(`[Inventory] Amount must be a positive integer: ${amount}`);
    }
}

// 유닛 추가
function AddUnit(unitId, amount = 1) {
    ValidateUnitId(unitId);
    ValidateAmount(amount);

    inventory[unitId] = (inventory[unitId] ?? 0) + amount;

    return {
        unitId,
        amount,
        count: inventory[unitId]
    };
}

// 유닛 제거
function RemoveUnit(unitId, amount = 1) {
    ValidateUnitId(unitId);
    ValidateAmount(amount);

    const currentCount = inventory[unitId] ?? 0;

    // 보유량이 부족하면 변경하지 않는다.
    if (currentCount < amount) {
        return null;
    }

    const remainingCount = currentCount - amount;

    if (remainingCount === 0) {
        delete inventory[unitId];
    } else {
        inventory[unitId] = remainingCount;
    }

    return {
        unitId,
        amount: -amount,
        count: remainingCount
    };
}

// 유닛 보유 수량 조회
function GetCount(unitId) {
    ValidateUnitId(unitId);

    return inventory[unitId] ?? 0;
}

// 지정 수량 이상 보유 여부
function HasUnit(unitId, amount = 1) {
    ValidateUnitId(unitId);
    ValidateAmount(amount);

    return GetCount(unitId) >= amount;
}

// 전체 인벤토리 조회
function GetAll() {
    return { ...inventory };
}

// 인벤토리 초기화
function ClearInventory() {
    for (const unitId of Object.keys(inventory)) {
        delete inventory[unitId];
    }
}

const Inventory = { AddUnit, RemoveUnit, GetCount, HasUnit, GetAll, ClearInventory };

export default Inventory;
