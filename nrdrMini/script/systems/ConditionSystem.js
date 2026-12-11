import { GradeTiers, Units, UnitTraits } from "../data/GameData.js";

// 슬로우 종류
const SLOW_TRAITS = new Set([
    UnitTraits.SLOW_CONFUSION,
    UnitTraits.SLOW_BINDING,
    UnitTraits.SLOW_DULL,
    UnitTraits.SLOW_PARALYSIS,
    UnitTraits.SLOW_POISON
]);

// 방어력 감소 종류
const ARMORSHRED_TRAITS = new Set([
    UnitTraits.ARMORSHRED_SHISUI,
    UnitTraits.ARMORSHRED_ITACHI,
    UnitTraits.ARMORSHRED_SASUKE,
    UnitTraits.ARMORSHRED_GARIPAKURA,
    UnitTraits.ARMORSHRED_KIBASHINO,
    UnitTraits.ARMORSHRED_RASA3RDA,
    UnitTraits.ARMORSHRED_HAKUGUREN,
    UnitTraits.ARMORSHRED_MUGEN
]);

// 인벤토리에서 조건에 해당하는 유닛 순회
function IterateInventory(inventory, callback) {
    for (const [unitId, amount] of Object.entries(inventory)) {
        callback(Units[unitId], amount);
    }
}

// 특정 특성을 가진 유닛 수
function CountUnitsWithTrait(inventory, trait) {
    let count = 0;

    IterateInventory(inventory, (unit, amount) => {
        if (unit.traits?.includes(trait)) {
            count += amount;
        }
    });

    return count;
}

// 서로 다른 특성 종류 수
function CountUniqueTraits(inventory, traitSet) {
    const foundTraits = new Set();

    IterateInventory(inventory, (unit) => {
        for (const trait of unit.traits ?? []) {
            if (traitSet.has(trait)) {
                foundTraits.add(trait);
            }
        }
    });

    return foundTraits.size;
}

// 특정 데미지 유형의 딜러 수
function CountDamageDealers(inventory, targetTrait, damageTrait = null) {
    let count = 0;

    IterateInventory(inventory, (unit, amount) => {
        const traits = unit.traits ?? [];

        if (!traits.includes(targetTrait)) return;

        if (damageTrait && !traits.includes(damageTrait)) return;

        count += amount;
    });

    return count;
}

// 특정 등급 이상 유닛 수
function CountUnitsAtLeastGrade(inventory, minGrade) {
    const minTier = GradeTiers[minGrade];

    if (minTier === undefined) return 0;

    let count = 0;

    IterateInventory(inventory, (unit, amount) => {
        const tier = GradeTiers[unit.grade];

        if (tier !== undefined && tier >= minTier) {
            count += amount;
        }
    });

    return count;
}

// 개수 조건 검사
function MeetsCountCondition(actualCount, requiredCount) {
    return (
        Number.isInteger(requiredCount) &&
        requiredCount >= 0 &&
        actualCount >= requiredCount
    );
}

// 단일 조건 평가
function EvaluateSingleCondition(condition, inventory) {
    const { type, requiredCount } = condition;

    switch (type) {
        case "trait":
            return MeetsCountCondition(
                CountUnitsWithTrait(inventory, condition.trait),
                requiredCount
            );

        case "uniqueSlow":
            return MeetsCountCondition(
                CountUniqueTraits(inventory, SLOW_TRAITS),
                requiredCount
            );

        case "uniqueArmorShred":
            return MeetsCountCondition(
                CountUniqueTraits(inventory, ARMORSHRED_TRAITS),
                requiredCount
            );

        case "damageDealer":
            return MeetsCountCondition(
                CountDamageDealers(inventory, condition.targetTrait, condition.damageTrait),
                requiredCount
            );

        case "grade":
            return MeetsCountCondition(
                CountUnitsAtLeastGrade(inventory, condition.minGrade),
                requiredCount
            );

        default:
            return false;
    }
}

// 조건 평가
function EvaluateCondition(condition, inventory) {
    if (!condition || typeof condition !== "object") {
        return false;
    }

    if (condition.all) {
        return (
            Array.isArray(condition.all) &&
            condition.all.length > 0 &&
            condition.all.every(subCondition =>
                EvaluateCondition(subCondition, inventory)
            )
        );
    }

    if (condition.any) {
        return (
            Array.isArray(condition.any) &&
            condition.any.length > 0 &&
            condition.any.some(subCondition =>
                EvaluateCondition(subCondition, inventory)
            )
        );
    }

    return EvaluateSingleCondition(condition, inventory);
}

const ConditionSystem = {
    EvaluateCondition
};

export default ConditionSystem;
