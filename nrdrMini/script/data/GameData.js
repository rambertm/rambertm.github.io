export const GameModes = {
    STAGE: "stage",
    QUIZ: "quiz",
};

export const Grades = {
    NORMAL: "normal",
    MAGIC: "magic",
    RARE: "rare",
    UNIQUE: "unique",
    HIDDEN: "hidden",
    LEGEND: "legend",
    ELITE: "elite",
    EPIC: "epic",
    SPECIAL: "special",
    SPECIAL_UNIQUE: "special_unique",
    LIMIT: "limit",
    INFINITY: "infinity",
    IMMORTAL: "immortal",
    MISU: "misu",
    INFINITY_MAT: "infinity_material",
    SPECIAL_MAT: "special_material",
    IMMORTAL_MAT: "immortal_material",
    NINJA: "ninja",
    ETC: "etc"
};

export const GradeNames = {
    [Grades.NORMAL]: "노말",
    [Grades.MAGIC]: "매직",
    [Grades.RARE]: "레어",
    [Grades.UNIQUE]: "유니크",
    [Grades.HIDDEN]: "히든",
    [Grades.LEGEND]: "전설",
    [Grades.ELITE]: "엘리트",
    [Grades.EPIC]: "에픽",
    [Grades.SPECIAL]: "스페셜",
    [Grades.SPECIAL_UNIQUE]: "스페셜",
    [Grades.LIMIT]: "리미트",
    [Grades.INFINITY]: "인피니티",
    [Grades.IMMORTAL]: "영멸",
    [Grades.MISU]: "미수",
    [Grades.INFINITY_MAT]: "인피니티 재료",
    [Grades.IMMORTAL_MAT]: "영멸 재료",
    [Grades.SPECIAL_MAT]: "스페셜 재료",
    [Grades.NINJA]: "닌자",
};

export const GradeColors = {
    [Grades.NORMAL]: {
        grade: "#FFFFFF",
        name: "#FFFF00",
        title: "#0080FF",
    },
    [Grades.MAGIC]: {
        grade: "#0080FF",
        name: "#FFFF00",
        title: "#0080FF",
    },
    [Grades.RARE]: {
        grade: "#8000FF",
        name: "#FFFF00",
        title: "#0080FF",
    },
    [Grades.UNIQUE]: {
        grade: "#FF00FF",
        name: "#FFFF00",
        title: "#0080FF",
    },
    [Grades.HIDDEN]: {
        grade: "#00FFFF",
        name: "#FFFF00",
        title: "#0080FF",
    },
    [Grades.LEGEND]: {
        grade: "#FF0000",
        name: "#FFFF00",
        title: "#0080FF",
    },
    [Grades.ELITE]: {
        grade: "#FF8040",
        name: "#FFFF00",
        title: "#0080FF",
    },
    [Grades.EPIC]: {
        grade: "#00FF40",
        name: "#FFFF00",
        title: "#0080FF",
    },
    [Grades.SPECIAL]: {
        grade: "#FFFF00",
        name: "#FFFF00",
        title: "#0080FF",
    },
    [Grades.SPECIAL_UNIQUE]: {
        grade: "#FFFF00",
        name: "#FF80FF",
        title: "#0080FF",
    },
    [Grades.LIMIT]: {
        grade: "#8080FF",
        name: "#FFFF00",
        title: "#0080FF",
    },
    [Grades.INFINITY]: {
        grade: "#FF80FF",
        name: "#FFFF00",
        title: "#FF80FF",
    },
    [Grades.IMMORTAL]: {
        grade: "#9F6082",
        name: "#FFFF00",
        title: "#DB89F5",
    },
    [Grades.MISU]: {
        grade: "#800040",
        name: "#FFFF00",
        title: "#0080FF",
    },
    [Grades.INFINITY_MAT]: {
        grade: "#FF80FF",
        name: "#FFFFFF",
        title: "#0080FF",
    },
    [Grades.IMMORTAL_MAT]: {
        grade: "#8000FF",
        name: "#808040",
        title: "#0080FF",
    },
    [Grades.SPECIAL_MAT]: {
        grade: "#FFFF00",
        name: "#FFFFFF",
        title: "#0080FF",
    },
    [Grades.NINJA]: {
        grade: "#FFFF80",
        name: "#80FF80",
        title: "#FFFF00",
    },
    [Grades.ETC]: {
        grade: "#FFFFFF",
        name: "#80FF80",
        title: "#0080FF",
    },
};

export const GradeTiers = {
    [Grades.SPECIAL_MAT]: 0,
    [Grades.INFINITY_MAT]: 0,
    [Grades.IMMORTAL_MAT]: 0,
    [Grades.NINJA]: 0,
    [Grades.ETC]: 0,
    [Grades.SPECIAL_UNIQUE]: 0,
    [Grades.NORMAL]: 1,
    [Grades.MAGIC]: 2,
    [Grades.RARE]: 3,
    [Grades.UNIQUE]: 4,
    [Grades.HIDDEN]: 5,
    [Grades.LEGEND]: 6,
    [Grades.ELITE]: 7,
    [Grades.MISU]: 7,
    [Grades.LIMIT]: 7,
    [Grades.EPIC]: 8,
    [Grades.SPECIAL]: 8,
    [Grades.INFINITY]: 9,
    [Grades.IMMORTAL]: 10,
};


export const UnitTraits = {
    LINE_DAMAGE: "line_damage",
    BOSS_DAMAGE: "boss_damage",

    PHYSICAL_DAMAGE: "physical_damage",
    MAGIC_DAMAGE: "magic_damage",

    ARMORSHRED_SHISUI: "armorshred_shisui",
    ARMORSHRED_ITACHI: "armorshred_itachi",
    ARMORSHRED_SASUKE: "armorshred_sasuke",
    ARMORSHRED_GARIPAKURA: "armorshred_garipakura",
    ARMORSHRED_KIBASHINO: "armorshred_kibashino",
    ARMORSHRED_RASA3RDA: "armorshred_rasa3rda",
    ARMORSHRED_HAKUGUREN: "armorshred_hakuguren",
    ARMORSHRED_MUGEN: "armorshred_mugen",

    STUN_SINGLE: "stun_single",
    STUN_AOE_MAIN: "stun_aoe_main",
    STUN_AOE_SUB: "stun_aoe_sub",

    SLOW_CONFUSION: "slow_confusion",
    SLOW_BINDING: "slow_binding",
    SLOW_DULL: "slow_dull",
    SLOW_PARALYSIS: "slow_paralysis",
    SLOW_POISON: "slow_poison",

    BUFF: "buff"
};

export const TraitNames = {
    [UnitTraits.SLOW_CONFUSION]: "혼란",
    [UnitTraits.SLOW_BINDING]: "속박",
    [UnitTraits.SLOW_DULL]: "둔화",
    [UnitTraits.SLOW_PARALYSIS]: "마비",
    [UnitTraits.SLOW_POISON]: "중독"
};

export const Resources = {
    PODKUN: "podkun",
    LUMBER: "lumber",
    GOLD: "gold",
    INFINITY_WISP: "infinity_wisp",
    CHAKRA_POINT: "chakra_point",
};

export const InfinityMaterialSettings = {
    limit: 2,
    cost: {
        [Resources.INFINITY_WISP]: 1,
        [Resources.GOLD]: 300
    }
};

const QUIZ_SCORE_SCALE = 40 / 56.25;

export const QuizSettings = {
    stageCount: 20,
    uniqueKeepCount: 3,
    duration: {
        fixed: 120,
        popup: 150
    },
    score: {
        base: 10,
        intervals: [
            { duration: 15, weight: 1.0 * QUIZ_SCORE_SCALE },
            { duration: 15, weight: 0.9 * QUIZ_SCORE_SCALE },
            { duration: 15, weight: 0.65 * QUIZ_SCORE_SCALE },
            { duration: 15, weight: 0.5 * QUIZ_SCORE_SCALE },
            { duration: 15, weight: 0.3 * QUIZ_SCORE_SCALE },
            { duration: 15, weight: 0.2 * QUIZ_SCORE_SCALE },
            { duration: 15, weight: 0.1 * QUIZ_SCORE_SCALE },
            { duration: 15, weight: 0.1 * QUIZ_SCORE_SCALE }
        ]
    }
};

export const MissionSettings = {
    rankD: {
        limit: 1,
        resetType: GameModes.STAGE,
        cost: {},
        clearCondition: {
            type: "grade",
            minGrade: Grades.UNIQUE,
            requiredCount: 1
        },
        rewards: [
            {
                type: "resource",
                resourceId: Resources.GOLD,
                amount: 50
            },
        ]
    },
    rankC: {
        limit: 1,
        resetType: GameModes.STAGE,
        cost: {},
        clearCondition: {
            type: "grade",
            minGrade: Grades.UNIQUE,
            requiredCount: 2
        },
        rewards: [
            {
                type: "resource",
                resourceId: Resources.LUMBER,
                amount: 1
            },
        ]
    },
    rankB: {
        limit: 1,
        resetType: GameModes.STAGE,
        cost: {},
        clearCondition: {
            any: [
                {
                    type: "grade",
                    minGrade: Grades.HIDDEN,
                    requiredCount: 1
                },
                {
                    all: [
                    {
                        type: "grade",
                        minGrade: Grades.UNIQUE,
                        requiredCount: 2
                    },
                    {
                        type: "trait",
                        trait: UnitTraits.STUN_SINGLE,
                        requiredCount: 1
                    }
                ]
                }
            ]
        },
        rewards: [
            {
                type: "resource",
                resourceId: Resources.LUMBER,
                amount: 2
            },
        ]
    },
    rankA: {
        limit: 1,
        resetType: GameModes.STAGE,
        cost: {},
        clearCondition: {
            type: "grade",
            minGrade: Grades.HIDDEN,
            requiredCount: 1
        },
        rewards: [
            {
                type: "resource",
                resourceId: Resources.LUMBER,
                amount: 4
            },
        ]
    },
    rankS1: {
        limit: 1,
        resetType: GameModes.STAGE,
        cost: {
            [Resources.LUMBER]:  7
        },
        clearCondition: {
            all: [
                {
                    type: "trait",
                    trait: UnitTraits.STUN_SINGLE,
                    requiredCount: 1
                },
                {
                    type: "damageDealer",
                    targetTrait: UnitTraits.BOSS_DAMAGE,
                    requiredCount: 2
                }
            ]
        },
        rewards: [
            {
                type: "unit",
                unitId: "special_material_mizukage",
                amount: 1
            },
        ]
    },
    rankS2: {
        limit: 1,
        resetType: GameModes.STAGE,
        cost: {
            [Resources.LUMBER]:  7
        },
        clearCondition: {
            all: [
                {
                    type: "trait",
                    trait: UnitTraits.STUN_SINGLE,
                    requiredCount: 1
                },
                {
                    type: "damageDealer",
                    targetTrait: UnitTraits.BOSS_DAMAGE,
                    requiredCount: 2
                }
            ]
        },
        rewards: [
            {
                type: "unit",
                unitId: "special_material_hanabi",
                amount: 1
            },
        ]
    },
    rankS3: {
        limit: 1,
        resetType: GameModes.STAGE,
        cost: {
            [Resources.LUMBER]:  10
        },
        clearCondition: {
            all: [
                {
                    type: "trait",
                    trait: UnitTraits.STUN_SINGLE,
                    requiredCount: 1
                },
                {
                    type: "damageDealer",
                    targetTrait: UnitTraits.BOSS_DAMAGE,
                    requiredCount: 2
                }
            ]
        },
        rewards: [
            {
                type: "unit",
                unitId: "special_material_nagato",
                amount: 1
            },
        ]
    },
    rankS4: {
        limit: 1,
        resetType: GameModes.STAGE,
        cost: {
            [Resources.LUMBER]:  7
        },
        clearCondition: {
            all: [
                {
                    type: "trait",
                    trait: UnitTraits.STUN_SINGLE,
                    requiredCount: 1
                },
                {
                    type: "damageDealer",
                    targetTrait: UnitTraits.BOSS_DAMAGE,
                    requiredCount: 2
                }
            ]
        },
        rewards: [
            {
                type: "unit",
                unitId: "special_material_raikage",
                amount: 1
            },
        ]
    },
    rankX1: {
        limit: 1,
        resetType: null,
        cost: {},
        clearCondition: {
            all: [
                {
                    type: "trait",
                    trait: UnitTraits.STUN_SINGLE,
                    requiredCount: 1
                },
                {
                    type: "damageDealer",
                    targetTrait: UnitTraits.BOSS_DAMAGE,
                    requiredCount: 3
                }
            ]
        },
        rewards: [
            {
                type: "randomUnit",
                unitIds: ["special_kabuto", "special_tobi"],
            },
        ]
    },
    rankX2: {
        limit: 1,
        resetType: null,
        cost: {},
        clearCondition: {
            all: [
                {
                    type: "trait",
                    trait: UnitTraits.STUN_SINGLE,
                    requiredCount: 1
                },
                {
                    type: "damageDealer",
                    targetTrait: UnitTraits.BOSS_DAMAGE,
                    requiredCount: 3
                }
            ]
        },
        rewards: [
            {
                type: "resource",
                resourceId: Resources.CHAKRA_POINT,
                amount: 1
            },
        ]
    },
    rankX3: {
        limit: 1,
        resetType: null,
        cost: {},
        clearCondition: {
            all: [
                {
                    type: "trait",
                    trait: UnitTraits.STUN_SINGLE,
                    requiredCount: 1
                },
                {
                    type: "damageDealer",
                    targetTrait: UnitTraits.BOSS_DAMAGE,
                    requiredCount: 3
                }
            ]
        },
        rewards: [
            {
                type: "unit",
                unitId: "ninja_scroll_1",
                amount: 3
            },
        ]
    },
    rankX4: {
        limit: 1,
        resetType: null,
        cost: {
            [Resources.LUMBER]: 10
        },
        clearCondition: {
            all: [
                {
                    type: "trait",
                    trait: UnitTraits.STUN_SINGLE,
                    requiredCount: 1
                },
                {
                    type: "damageDealer",
                    targetTrait: UnitTraits.BOSS_DAMAGE,
                    requiredCount: 3
                }
            ]
        },
        rewards: [
            {
                type: "unit",
                unitId: "immortal_material_naruto",
                amount: 1
            }
        ]
    },
    rankX5: {
        limit: 1,
        resetType: null,
        cost: {
            [Resources.LUMBER]: 10
        },
        clearCondition: {
            all: [
                {
                    type: "trait",
                    trait: UnitTraits.STUN_SINGLE,
                    requiredCount: 1
                },
                {
                    type: "damageDealer",
                    targetTrait: UnitTraits.BOSS_DAMAGE,
                    requiredCount: 3
                }
            ]
        },
        rewards: [
            {
                type: "unit",
                unitId: "immortal_material_sasuke",
                amount: 1
            }
        ]
    },
    rankX6: {
        limit: 1,
        resetType: null,
        cost: {
            [Resources.LUMBER]: 10
        },
        clearCondition: {
            all: [
                {
                    type: "trait",
                    trait: UnitTraits.STUN_SINGLE,
                    requiredCount: 1
                },
                {
                    type: "damageDealer",
                    targetTrait: UnitTraits.BOSS_DAMAGE,
                    requiredCount: 3
                }
            ]
        },
        rewards: [
            {
                type: "unit",
                unitId: "infinity_material_darkzetsu",
                amount: 1
            }
        ]
    }
}

export const UncraftSettings = {
    successChance: 0.55,

    bonusLumberChance: 0.1,
    bonusLumberAmount: 1
};

export const PodkunExchangeSettings = {
    normal: {
        grade: Grades.NORMAL,
        successChance: 1
    },

    magic: {
        grade: Grades.MAGIC,
        successChance: 1
    },

    basicChakra: {
        targetId: "etc_chakra_basic",
        successChance: 0.9
    },

    lumber: {
        resourceId: Resources.LUMBER,
        amount: 1,
        successChance: 0.55
    },

    podkun1: {
        limit: 1
    },

    podkun2: {
        limit: 1
    }
};

export const GachaSettings = {
    normalMagic: {
        gachaName: "하급 도박",
        lumberCost: 1,
        successChance: 0.8
    },

    rare: {
        gachaName: "중급 도박",
        lumberCost: 2,
        successChance: 0.70,
        ninjaScrollChance: 0.77
    },

    unique: {
        gachaName: "고급 도박",
        lumberCost: 4,
        successChance: 0.75,
        uniqueChance: 0.82,
        specialKabutoChance: 0.099,
    },

    chakra: {
        gachaName: "차크라 도박",
        goldCost: 100,
        lumberCost: 3,
        chakraChance: 0.9,
        spacialChakraChance: 0.01,
        saradaChance: 0.07
    }
};

export const SellSettings = {
    [Grades.NORMAL]: {
        successChance: 0.7,
        podkunAmount: 1,
        bonusLumberChance: 0.1,
        bonusLumberAmount: 1
    },
    [Grades.MAGIC]: {
        successChance: 0.7,
        podkunAmount: 1,
        bonusLumberChance: 0.1,
        bonusLumberAmount: 1
    },
    [Grades.RARE]: {
        successChance: 0.65,
        podkunAmount: 2,
        bonusLumberChance: 0.1,
        bonusLumberAmount: 2
    },
    [Grades.UNIQUE]: {
        successChance: 0.65,
        podkunAmount: 3,
        bonusLumberChance: 0.1,
        bonusLumberAmount: 4,

        failureReward: {
            unitId: "special_kabuto",
            chance: 0.1
        }
    },
    [Grades.SPECIAL_UNIQUE]: {
        successChance: 0.65,
        podkunAmount: 3,
        bonusLumberChance: 0.1,
        bonusLumberAmount: 4,

        failureReward: {
            unitId: "special_kabuto",
            chance: 0.1
        }
    }
};

export const SellUnitSettings = {
    ninja_scroll_1: {
        successChance: 0.65,
        podkunAmount: 1,
        bonusLumberChance: 0.1,
        bonusLumberAmount: 1
    },
}

export const StageSettings = [
    {
        id: 1,
        duration: {
            fixed: 60,
            popup: 60
        },
        bgm: "STAGE_1",

        initialRewards: {
            units: [
                {
                    type: "random",
                    grade: Grades.UNIQUE,
                    amount: 1,
                    reason: "카카시 방울뺏기 보상"
                },
                {
                    type: "random",
                    grade: Grades.UNIQUE,
                    amount: 1,
                    reason: "솔로플레이 보상"
                },
                {
                    type: "fixed",
                    unitId: "ninja_scroll_1",
                    amount: 1,
                    reason: "솔로플레이 보상"
                },
            ],
            resources: {
                [Resources.PODKUN]: 26,
                [Resources.LUMBER]: 1,
                //[Resources.GOLD]: 1000,
                //[Resources.INFINITY_WISP]: 3
            }
        },

        importantMessage: [
            [
                {
                    type: "text",
                    text: "STAGE ",
                    color: "yellow"
                },
                {
                    type: "text",
                    text: " 1",
                    color: "white"
                }
            ],
            [
                {
                    type: "text",
                    text: "곧 5라운드 무동 보스 출현!",
                    color: "white"
                }
            ]
        ],

        startMessage: {
            intro: "게임이 시작되고 곧 5라운드 무동 보스가 출현합니다!",
            objective: "주어진 시간 내에 가능한 임무를 완수하여 추가 자원을 획득하시기 바랍니다."
        },

        clearCondition: {
            any: [
                {
                    type: "grade",
                    minGrade: Grades.HIDDEN,
                    requiredCount: 1
                },
                {
                    type: "grade",
                    minGrade: Grades.UNIQUE,
                    requiredCount: 2
                }
            ]
        },

        bonusReward: {
            clearCondition: {
                type: "grade",
                minGrade: Grades.HIDDEN,
                requiredCount: 1
            },
            resources: [
                {
                    resourceId: Resources.LUMBER,
                    amount: 1
                }
            ],
        }
    },
    {
        id: 2,
        duration: {
            fixed: 90,
            popup: 90
        },
        bgm: "STAGE_2",

        initialRewards: {
            resources: {
                [Resources.PODKUN]: 23,
                [Resources.LUMBER]: 11,
            }
        },

        importantMessage: [
            [
                {
                    type: "text",
                    text: "STAGE ",
                    color: "yellow"
                },
                {
                    type: "text",
                    text: " 2",
                    color: "white"
                }
            ],
            [
                {
                    type: "text",
                    text: "곧 10라운드 유동 보스 출현!",
                    color: "white"
                }
            ]
        ],

        startMessage: {
            intro: "곧 10라운드 유동 보스가 출현!",
            objective: "히든 1개 이상 필요!!"
        },

        clearCondition: {
            type: "grade",
            minGrade: Grades.HIDDEN,
            requiredCount: 1
        },
    },
    {
        id: 3,
        duration: {
            fixed: 120,
            popup: 150
        },
        bgm: "STAGE_3",

        initialRewards: {
            units: [
                {
                    type: "fixed",
                    unitId: "ninja_scroll_5",
                    amount: 1,
                    reason: "난이도 효과 보상"
                },
            ],
            resources: {
                [Resources.PODKUN]: 32,
                [Resources.LUMBER]: 10,
            }
        },

        importantMessage: [
            [
                {
                    type: "text",
                    text: "STAGE ",
                    color: "yellow"
                },
                {
                    type: "text",
                    text: " 3",
                    color: "white"
                }
            ],
            [
                {
                    type: "text",
                    text: "곧 15라운드 무동 보스 출현!",
                    color: "white"
                }
            ]
        ],

        startMessage: {
            intro: "곧 15라운드 무동 보스가 출현!",
            objective: "히든급 3개 또는 전설급 2개 또는 엘리트 이상 1개가 필요!!"
        },

        clearCondition: {
            any: [
                {
                    type: "grade",
                    minGrade: Grades.HIDDEN,
                    requiredCount: 3
                },
                {
                    type: "grade",
                    minGrade: Grades.LEGEND,
                    requiredCount: 2
                },
                {
                    type: "grade",
                    minGrade: Grades.ELITE,
                    requiredCount: 1
                }
            ]
        },
    },
    {
        id: 4,
        duration: {
            fixed: 120,
            popup: 120
        },
        bgm: "STAGE_4",

        initialRewards: {
            resources: {
                [Resources.GOLD]: 50,
                [Resources.PODKUN]: 34,
                [Resources.LUMBER]: 10,
            }
        },

        importantMessage: [
            [
                {
                    type: "text",
                    text: "STAGE ",
                    color: "yellow"
                },
                {
                    type: "text",
                    text: " 4",
                    color: "white"
                }
            ],
            [
                {
                    type: "text",
                    text: "곧 20라운드 유동 보스 출현!",
                    color: "white"
                }
            ]
        ],

        startMessage: {
            intro: "곧 20라운드 유동 보스가 출현!",
            objective: "엘리트 이상 1개가 필요!!"
        },

        clearCondition: {
            type: "grade",
            minGrade: Grades.ELITE,
            requiredCount: 1
        },
    },
    {
        id: 5,
        duration: {
            fixed: 120,
            popup: 120
        },
        bgm: "STAGE_5",

        initialRewards: {
            resources: {
                [Resources.GOLD]: 50,
                [Resources.PODKUN]: 26,
                [Resources.LUMBER]: 12,
            }
        },

        importantMessage: [
            [
                {
                    type: "text",
                    text: "STAGE ",
                    color: "yellow"
                },
                {
                    type: "text",
                    text: " 5",
                    color: "white"
                }
            ],
            [
                {
                    type: "text",
                    text: "곧 25라운드 무동 보스 출현!",
                    color: "white"
                }
            ]
        ],

        startMessage: {
            intro: "곧 25라운드 무동 보스가 출현!",
            objective: "에픽 1개 또는 마법 보스딜러 1개 이상이 필요!!"
        },

        clearCondition: {
            any: [
                {
                    type: "grade",
                    minGrade: Grades.EPIC,
                    requiredCount: 1
                },
                {
                    type: "damageDealer",
                    targetTrait: UnitTraits.BOSS_DAMAGE,
                    damageTrait: UnitTraits.MAGIC_DAMAGE,
                    requiredCount: 1
                }
            ]
        },
    },
    {
        id: 6,
        duration: {
            fixed: 120,
            popup: 150
        },
        bgm: "STAGE_6",

        initialRewards: {
            units: [
                {
                    type: "fixed",
                    unitId: "etc_chakra_element",
                    amount: 1,
                    reason: "솔로 플레이 보상"
                }
            ],
            resources: {
                [Resources.GOLD]: 50,
                [Resources.PODKUN]: 28,
                [Resources.LUMBER]: 12,
            }
        },

        importantMessage: [
            [
                {
                    type: "text",
                    text: "STAGE ",
                    color: "yellow"
                },
                {
                    type: "text",
                    text: " 6",
                    color: "white"
                }
            ],
            [
                {
                    type: "text",
                    text: "곧 30라운드 유동 보스 출현!",
                    color: "white"
                }
            ]
        ],

        startMessage: {
            intro: "곧 30라운드 유동 보스가 출현!",
            objective: "에픽 1개 또는 마법 보스딜러 1개 이상이 필요!!"
        },

        clearCondition: {
            any: [
                {
                    type: "grade",
                    minGrade: Grades.EPIC,
                    requiredCount: 1
                },
                {
                    type: "damageDealer",
                    targetTrait: UnitTraits.BOSS_DAMAGE,
                    damageTrait: UnitTraits.MAGIC_DAMAGE,
                    requiredCount: 1
                }
            ]
        },
    },
    {
        id: 7,
        duration: {
            fixed: 120,
            popup: 150
        },
        bgm: "STAGE_7",

        initialRewards: {
            resources: {
                [Resources.GOLD]: 100,
                [Resources.PODKUN]: 32,
                [Resources.LUMBER]: 19,
            }
        },

        importantMessage: [
            [
                {
                    type: "text",
                    text: "STAGE ",
                    color: "yellow"
                },
                {
                    type: "text",
                    text: " 7",
                    color: "white"
                }
            ],
            [
                {
                    type: "text",
                    text: "곧 35라운드 무동 보스 출현!",
                    color: "white"
                }
            ]
        ],

        startMessage: {
            intro: "곧 35라운드 무동 보스가 출현!",
            objective: "3개체 이상(마법 보스딜러 2개 포함) 필요!!"
        },

        clearCondition: {
            all: [
                {
                    type: "grade",
                    minGrade: Grades.ELITE,
                    requiredCount: 3
                },
                {
                    type: "damageDealer",
                    targetTrait: UnitTraits.BOSS_DAMAGE,
                    damageTrait: UnitTraits.MAGIC_DAMAGE,
                    requiredCount: 2
                }
            ]
        },
    },
    {
        id: 8,
        duration: {
            fixed: 120,
            popup: 150
        },
        bgm: "STAGE_8",

        initialRewards: {
            units: [
                {
                    type: "fixed",
                    unitId: "etc_chakra_element",
                    amount: 1,
                    reason: "솔로 플레이 보상"
                }
            ],
            resources: {
                [Resources.GOLD]: 100,
                [Resources.PODKUN]: 38,
                [Resources.LUMBER]: 22,
            }
        },

        importantMessage: [
            [
                {
                    type: "text",
                    text: "STAGE ",
                    color: "yellow"
                },
                {
                    type: "text",
                    text: " 8",
                    color: "white"
                }
            ],
            [
                {
                    type: "text",
                    text: "곧 40라운드 유동 보스 출현!",
                    color: "white"
                }
            ]
        ],

        startMessage: {
            intro: "곧 40라운드 유동 보스가 출현!",
            objective: "4개체 이상(마법 보스딜러 2개 포함) 필요!!"
        },

        clearCondition: {
            all: [
                {
                    type: "grade",
                    minGrade: Grades.ELITE,
                    requiredCount: 4
                },
                {
                    type: "damageDealer",
                    targetTrait: UnitTraits.BOSS_DAMAGE,
                    damageTrait: UnitTraits.MAGIC_DAMAGE,
                    requiredCount: 2
                }
            ]
        },
    },
    {
        id: 9,
        duration: {
            fixed: 150,
            popup: 180
        },
        bgm: "STAGE_9",

        initialRewards: {
            resources: {
                [Resources.GOLD]: 150,
                [Resources.PODKUN]: 48,
                [Resources.LUMBER]: 35,
            }
        },

        importantMessage: [
            [
                {
                    type: "text",
                    text: "STAGE ",
                    color: "yellow"
                },
                {
                    type: "text",
                    text: " 9",
                    color: "white"
                }
            ],
            [
                {
                    type: "text",
                    text: "곧 45라운드 무동 보스 출현!",
                    color: "white"
                }
            ]
        ],

        startMessage: {
            intro: "곧 45라운드 유동 보스가 출현!",
            objective: "7개체 이상(마법 보스딜러 3개 포함) 필요!!"
        },

        clearCondition: {
            all: [
                {
                    type: "grade",
                    minGrade: Grades.ELITE,
                    requiredCount: 7
                },
                {
                    type: "damageDealer",
                    targetTrait: UnitTraits.BOSS_DAMAGE,
                    damageTrait: UnitTraits.MAGIC_DAMAGE,
                    requiredCount: 3
                }
            ]
        },
    },
    {
        id: 10,
        duration: {
            fixed: 150,
            popup: 180
        },
        bgm: "STAGE_10",

        initialRewards: {
            resources: {
                [Resources.GOLD]: 100,
                [Resources.PODKUN]: 55,
                [Resources.LUMBER]: 45,
            }
        },

        importantMessage: [
            [
                {
                    type: "text",
                    text: "STAGE ",
                    color: "yellow"
                },
                {
                    type: "text",
                    text: " 10",
                    color: "white"
                }
            ],
            [
                {
                    type: "text",
                    text: "곧 50라운드 유동 보스 출현!",
                    color: "white"
                }
            ]
        ],

        startMessage: {
            intro: "곧 50라운드 유동 보스가 출현!",
            objective: "8개체 이상(마법 보스딜러 3개 포함) 필요!!"
        },

        clearCondition: {
            all: [
                {
                    type: "grade",
                    minGrade: Grades.ELITE,
                    requiredCount: 8
                },
                {
                    type: "damageDealer",
                    targetTrait: UnitTraits.BOSS_DAMAGE,
                    damageTrait: UnitTraits.MAGIC_DAMAGE,
                    requiredCount: 3
                }
            ]
        },
    },
    {
        id: 11,
        duration: {
            fixed: 150,
            popup: 210
        },
        bgm: "STAGE_11",

        initialRewards: {
            resources: {
                [Resources.GOLD]: 100,
                [Resources.PODKUN]: 49,
                [Resources.LUMBER]: 36,
                [Resources.INFINITY_WISP]: 3,
            }
        },

        importantMessage: [
            [
                {
                    type: "text",
                    text: "STAGE ",
                    color: "yellow"
                },
                {
                    type: "text",
                    text: " 11",
                    color: "white"
                }
            ],
            [
                {
                    type: "text",
                    text: "곧 55라운드 무동 보스 출현!",
                    color: "white"
                }
            ]
        ],

        startMessage: {
            intro: "곧 55라운드 무동 보스가 출현!",
            objective: "10개체 이상(1스턴/3슬로우/마법 보스딜러 5개/1영멸 또는 인피 포함) 필요!!"
        },

        clearCondition: {
            all: [
                {
                    any: [
                        {
                            type: "trait",
                            trait: UnitTraits.STUN_AOE_MAIN,
                            requiredCount: 1
                        },
                        {
                            type: "trait",
                            trait: UnitTraits.STUN_AOE_SUB,
                            requiredCount: 2
                        }
                    ]
                },
                {
                    type: "uniqueSlow",
                    requiredCount: 3
                },
                {
                    type: "grade",
                    minGrade: Grades.ELITE,
                    requiredCount: 10
                },
                {
                    type: "damageDealer",
                    targetTrait: UnitTraits.BOSS_DAMAGE,
                    damageTrait: UnitTraits.MAGIC_DAMAGE,
                    requiredCount: 5
                },
                {
                    type: "grade",
                    minGrade: Grades.INFINITY,
                    requiredCount: 1
                },
            ]
        },
    },
    {
        id: 12,
        duration: {
            fixed: 180,
            popup: 240
        },
        bgm: "STAGE_12",

        initialRewards: {
            resources: {
                [Resources.PODKUN]: 29,
                [Resources.LUMBER]: 19,
            }
        },

        importantMessage: [
            [
                {
                    type: "text",
                    text: "STAGE ",
                    color: "yellow"
                },
                {
                    type: "text",
                    text: " 12",
                    color: "white"
                }
            ],
            [
                {
                    type: "text",
                    text: "곧 무한 츠쿠요미와 60라운드 무동 보스 출현!",
                    color: "white"
                }
            ]
        ],

        startMessage: {
            intro: "곧 무한 츠쿠요미와 60라운드 무동 보스가 출현!",
            objective: "13개체 이상(풀깍+5 보스딜러 또는 8 보스딜러) 필요!!"
        },

        clearCondition: {
            all: [
                {
                    type: "grade",
                    minGrade: Grades.ELITE,
                    requiredCount: 13
                },
                {
                    any: [
                        {
                            all: [
                                {
                                    type: "uniqueArmorShred",
                                    requiredCount: 8
                                },
                                {
                                    type: "damageDealer",
                                    targetTrait: UnitTraits.BOSS_DAMAGE,
                                    requiredCount: 5
                                }
                            ]
                        },
                        {
                            type: "damageDealer",
                            targetTrait: UnitTraits.BOSS_DAMAGE,
                            requiredCount: 8
                        }
                    ]
                }
            ]
        }
    }
];

export const TextCommandTargets = {
    "!고도": {
        action: "statistic",
        targetId: "unique"
    },
    "!godo": {
        action: "statistic",
        targetId: "unique"
    },
    "!중도": {
        action: "statistic",
        targetId: "rare"
    },
    "!jungdo": {
        action: "statistic",
        targetId: "rare"
    },
    "!하도": {
        action: "statistic",
        targetId: "normalMagic"
    },
    "!hado": {
        action: "statistic",
        targetId: "normalMagic"
    },
    "-토비 구매": {
        action: "craft",
        targetId: "special_tobi"
    },
    "-카부토 구매": {
        action: "craft",
        targetId: "special_kabuto"
    },
    "6꼬리 조합": {
        action: "craft",
        targetId: "hidden_sixtails"
    },
    "sixtails": {
        action: "craft",
        targetId: "hidden_sixtails"
    },
    "히나타 조합": {
        action: "craft",
        targetId: "hidden_hinata"
    },
    "hinata": {
        action: "craft",
        targetId: "hidden_hinata"
    },
    "가마키치 조합": {
        action: "craft",
        targetId: "hidden_gamakichi"
    },
    "gamakichi": {
        action: "craft",
        targetId: "hidden_gamakichi"
    },
    "지라이야 조합": {
        action: "craft",
        targetId: "hidden_jiraiya"
    },
    "jiraiya": {
        action: "craft",
        targetId: "hidden_jiraiya"
    },
    "키바 조합": {
        action: "craft",
        targetId: "hidden_kiba"
    },
    "kiba": {
        action: "craft",
        targetId: "hidden_kiba"
    },
    "기린 조합": {
        action: "craft",
        targetId: "hidden_kirin"
    },
    "kirin": {
        action: "craft",
        targetId: "hidden_kirin"
    },
    "마키 조합": {
        action: "craft",
        targetId: "hidden_maki"
    },
    "maki": {
        action: "craft",
        targetId: "hidden_maki"
    },
    "하시라마 조합": {
        action: "craft",
        targetId: "hidden_hashirama"
    },
    "hashirama": {
        action: "craft",
        targetId: "hidden_hashirama"
    },
    "토비라마 조합": {
        action: "craft",
        targetId: "hidden_tobirama"
    },
    "tobirama": {
        action: "craft",
        targetId: "hidden_tobirama"
    },
    "테마리 조합": {
        action: "craft",
        targetId: "hidden_temari"
    },
    "temari": {
        action: "craft",
        targetId: "hidden_temari"
    },
    "쿠로츠치 조합": {
        action: "craft",
        targetId: "hidden_kurotsuchi"
    },
    "kurotsuchi": {
        action: "craft",
        targetId: "hidden_kurotsuchi"
    },
    "아카츠치 조합": {
        action: "craft",
        targetId: "hidden_akatsuchi"
    },
    "akatsuchi": {
        action: "craft",
        targetId: "hidden_akatsuchi"
    },
    "키츠치 조합": {
        action: "craft",
        targetId: "hidden_kitsuchi"
    },
    "kitsuchi": {
        action: "craft",
        targetId: "hidden_kitsuchi"
    },
    "토루네 조합": {
        action: "craft",
        targetId: "hidden_torune"
    },
    "torune": {
        action: "craft",
        targetId: "hidden_torune"
    },
    "단조 조합": {
        action: "craft",
        targetId: "hidden_danzo"
    },
    "danzo": {
        action: "craft",
        targetId: "hidden_danzo"
    },
    "한조 조합": {
        action: "craft",
        targetId: "hidden_hanzo"
    },
    "hanzo": {
        action: "craft",
        targetId: "hidden_hanzo"
    },
    "오로치마루 조합": {
        action: "craft",
        targetId: "hidden_orochimaru"
    },
    "orochimaru": {
        action: "craft",
        targetId: "hidden_orochimaru"
    },
    "쥬고 조합": {
        action: "craft",
        targetId: "hidden_juugo"
    },
    "jugo": {
        action: "craft",
        targetId: "hidden_juugo"
    },
    "스파이 조합": {
        action: "craft",
        targetId: "hidden_spy"
    },
    "spy": {
        action: "craft",
        targetId: "hidden_spy"
    },
    "아오 조합": {
        action: "craft",
        targetId: "hidden_ao"
    },
    "ao": {
        action: "craft",
        targetId: "hidden_ao"
    },
    "시이 조합": {
        action: "craft",
        targetId: "hidden_shii"
    },
    "shii": {
        action: "craft",
        targetId: "hidden_shii"
    },
    "사소리 조합": {
        action: "craft",
        targetId: "hidden_sasori"
    },
    "sasori": {
        action: "craft",
        targetId: "hidden_sasori"
    },
    "닌자도 조합": {
        action: "craft",
        targetId: "hidden_ninjado"
    },
    "ninjado": {
        action: "craft",
        targetId: "hidden_ninjado"
    },

    "육도선인의 눈을 물려받은 자": {
        action: "craft",
        targetId: "limit_indra"
    },
    "otsutsuki indra": {
        action: "craft",
        targetId: "limit_indra"
    },
    "육도선인의 육체를 물려받은 자": {
        action: "craft",
        targetId: "limit_asura"
    },
    "otsutsuki asura": {
        action: "craft",
        targetId: "limit_asura"
    },

    "두 사람의 유대감": {
        action: "craft",
        targetId: "immortal_naruto"
    },
    "majestic susanoo naruto": {
        action: "craft",
        targetId: "immortal_naruto"
    },
    "또 한명의 호카게": {
        action: "craft",
        targetId: "immortal_sasuke"
    },
    "majestic susanoo sasuke": {
        action: "craft",
        targetId: "immortal_sasuke"
    },
    "안녕과 질서를 가져온 자": {
        action: "craft",
        targetId: "immortal_hagoromo"
    },
    "otsutsuki hagoromo": {
        action: "craft",
        targetId: "immortal_hagoromo"
    },
    "신목의 부활을 꾀하는 자": {
        action: "craft",
        targetId: "immortal_momoshiki"
    },
    "otsutsuki momoshiki": {
        action: "craft",
        targetId: "immortal_momoshiki"
    },
    "나의 의지는 카구야다": {
        action: "craft",
        targetId: "immortal_kaguya"
    },
    "otsutsuki kaguya": {
        action: "craft",
        targetId: "immortal_kaguya"
    },
};

export const Units = {
    normal_naruto: {
        name: "나루토",
        grade: Grades.NORMAL,
        recipeMenu: [
            {
                target: "magic_jiraiya",
                shortcut: "z"
            },
            {
                target: "rare_naruto",
                shortcut: "x"
            }
        ]
    },
    normal_sakura: {
        name: "사쿠라",
        grade: Grades.NORMAL,
        recipeMenu: [
            {
                target: "magic_tsunade",
                shortcut: "z"
            },
            {
                target: "rare_inoichi",
                shortcut: "x"
            },
            {
                target: "epic_sakura",
                shortcut: "c"
            }
        ]
    },
    normal_temari: {
        name: "테마리",
        grade: Grades.NORMAL,
        recipeMenu: [
            {
                target: "magic_kankuro",
                shortcut: "z"
            },
            {
                target: "magic_shikamaru",
                shortcut: "x"
            },
            {
                target: "unique_tenten",
                shortcut: "c"
            }
        ]
    },
    normal_sasuke: {
        name: "사스케",
        grade: Grades.NORMAL,
        recipeMenu: [
            {
                target: "magic_sasuke",
                shortcut: "z"
            },
            {
                target: "rare_suigetsu",
                shortcut: "x"
            }
        ]
    },
    normal_kabuto: {
        name: "카부토",
        grade: Grades.NORMAL,
        recipeMenu: [
            {
                target: "magic_kiba",
                shortcut: "z"
            },
            {
                target: "magic_orochimaru",
                shortcut: "x"
            }
        ]
    },
    normal_yamato: {
        name: "야마토",
        grade: Grades.NORMAL,
        recipeMenu: [
            {
                target: "rare_izumo",
                shortcut: "z"
            },
            {
                target: "rare_aoba",
                shortcut: "x"
            },
            {
                target: "unique_yamato",
                shortcut: "c"
            }
        ]
    },
    normal_sai: {
        name: "사이",
        grade: Grades.NORMAL,
        recipeMenu: [
            {
                target: "rare_kakashi",
                shortcut: "z"
            },
            {
                target: "unique_sai",
                shortcut: "x"
            }
        ]
    },
    normal_anbu: {
        name: "암부",
        grade: Grades.NORMAL,
        recipeMenu: [
            {
                target: "magic_choji",
                shortcut: "z"
            },
            {
                target: "rare_ningame",
                shortcut: "x"
            }
        ]
    },
    normal_karin: {
        name: "카린",
        grade: Grades.NORMAL,
        recipeMenu: [
            {
                target: "magic_juugo",
                shortcut: "z"
            }
        ]
    },
    normal_sasori: {
        name: "사소리",
        grade: Grades.NORMAL,
        recipeMenu: [
            {
                target: "magic_zetsu",
                shortcut: "z"
            },
            {
                target: "rare_sasori",
                shortcut: "x"
            }
        ]
    },

    magic_choji: {
        name: "쵸지",
        grade: Grades.MAGIC,
        recipe: {
            normal_anbu: 1,
            normal_temari: 1
        },
        recipeMenu: [
            {
                target: "rare_asuma",
                shortcut: "z"
            },
            {
                target: "rare_karui",
                shortcut: "x"
            }
        ]
    },
    magic_kiba: {
        name: "키바",
        grade: Grades.MAGIC,
        recipe: {
            normal_kabuto: 1,
            normal_naruto: 1
        },
        recipeMenu: [
            {
                target: "rare_hinata",
                shortcut: "z"
            },
            {
                target: "unique_shino",
                shortcut: "x"
            }
        ]
    },
    magic_shikamaru: {
        name: "시카마루",
        grade: Grades.MAGIC,
        recipe: {
            normal_temari: 2
        },
        recipeMenu: [
            {
                target: "rare_kotetsu",
                shortcut: "z"
            },
            {
                target: "legend_shikamaru",
                shortcut: "x"
            },
            {
                target: "legend_choji",
                shortcut: "c"
            }
        ]
    },
    magic_sasuke: {
        name: "사스케 주인1",
        grade: Grades.MAGIC,
        recipe: {
            normal_sasuke: 2
        },
        recipeMenu: [
            {
                target: "rare_sasuke",
                shortcut: "z"
            },
            {
                target: "rare_itachi",
                shortcut: "x"
            }
        ]
    },
    magic_zetsu: {
        name: "제츠",
        grade: Grades.MAGIC,
        title: "아카츠키",
        recipe: {
            normal_sasori: 1,
            normal_sai: 1
        },
        recipeMenu: [
            {
                target: "rare_tobi",
                shortcut: "z"
            },
            {
                target: "rare_kakuzu",
                shortcut: "x"
            },
            {
                target: "unique_zetsu",
                shortcut: "c"
            }
        ]
    },
    magic_jiraiya: {
        name: "지라이야",
        grade: Grades.MAGIC,
        recipe: {
            normal_naruto: 1,
            normal_yamato: 1
        },
        recipeMenu: [
            {
                target: "rare_gamaken",
                shortcut: "z"
            },
            {
                target: "unique_jiraiya",
                shortcut: "x"
            },
            {
                target: "unique_nagato",
                shortcut: "c"
            }
        ]
    },
    magic_tsunade: {
        name: "츠나데",
        grade: Grades.MAGIC,
        title: "전설의 3닌자",
        recipe: {
            normal_sakura: 2
        },
        recipeMenu: [
            {
                target: "rare_katsuyu",
                shortcut: "z"
            }
        ]
    },
    magic_kankuro: {
        name: "칸쿠로",
        grade: Grades.MAGIC,
        recipe: {
            normal_temari: 1,
            normal_sai: 1
        },
        recipeMenu: [
            {
                target: "rare_gaara",
                shortcut: "z"
            },
            {
                target: "unique_kankuro",
                shortcut: "x"
            },
            {
                target: "unique_omoi",
                shortcut: "c"
            }
        ]
    },
    magic_juugo: {
        name: "쥬고",
        grade: Grades.MAGIC,
        title: "천칭",
        recipe: {
            normal_karin: 2
        },
        recipeMenu: [
            {
                target: "rare_haku",
                shortcut: "z"
            },
            {
                target: "unique_juugo",
                shortcut: "x"
            },
            {
                target: "etc_chakra_seal",
                shortcut: "c"
            }
        ]
    },
    magic_orochimaru: {
        name: "오로치마루",
        grade: Grades.MAGIC,
        recipe: {
            normal_kabuto: 1,
            normal_yamato: 1
        },
        recipeMenu: [
            {
                target: "rare_manda",
                shortcut: "z"
            },
            {
                target: "unique_anko",
                shortcut: "x"
            },
        ]
    },

    rare_naruto: {
        name: "나루토",
        grade: Grades.RARE,
        title: "4꼬리 해방",
        recipe: {
            magic_jiraiya: 1,
            normal_naruto: 1,
            normal_yamato: 1
        },
        recipeMenu: [
            {
                target: "unique_naruto",
                shortcut: "z"
            },
            {
                target: "unique_kushina",
                shortcut: "x"
            },
        ]
    },
    rare_inoichi: {
        name: "야마나카 이노이치",
        grade: Grades.RARE,
        recipe: {
            magic_choji: 1,
            normal_sakura: 1,
            normal_kabuto: 1
        },
        recipeMenu: [
            {
                target: "unique_shizune",
                shortcut: "z"
            },
            {
                target: "unique_ino",
                shortcut: "x"
            },
            {
                target: "unique_fu",
                shortcut: "c"
            },
        ]
    },
    rare_suigetsu: {
        name: "스이게츠",
        grade: Grades.RARE,
        recipe: {
            magic_juugo: 1,
            normal_sasuke: 1,
            normal_karin: 1
        },
        recipeMenu: [
            {
                target: "unique_sasuke",
                shortcut: "z"
            },
            {
                target: "unique_chojuro",
                shortcut: "x"
            },
        ]
    },
    rare_izumo: {
        name: "이즈모",
        grade: Grades.RARE,
        recipe: {
            magic_shikamaru: 1,
            normal_yamato: 1,
            normal_anbu: 1
        }
    },
    rare_aoba: {
        name: "아오바",
        grade: Grades.RARE,
        recipe: {
            magic_shikamaru: 1,
            normal_yamato: 1,
            normal_sai: 1
        }
    },
    rare_kakashi: {
        name: "카카시",
        grade: Grades.RARE,
        title: "암부",
        recipe: {
            normal_sai: 1,
            normal_naruto: 1,
            normal_sasuke: 1
        },
        recipeMenu: [
            {
                target: "unique_kakashi",
                shortcut: "z"
            },
            {
                target: "unique_rin",
                shortcut: "x"
            }
        ]
    },
    rare_ningame: {
        name: "가이 거북이",
        grade: Grades.RARE,
        recipe: {
            normal_anbu: 1,
            normal_sai: 1,
            normal_temari: 1,
        },
        recipeMenu: [
            {
                target: "unique_rocklee",
                shortcut: "z"
            }
        ]
    },
    rare_sasori: {
        name: "사소리",
        grade: Grades.RARE,
        title: "히루코",
        recipe: {
            magic_orochimaru: 1,
            normal_sasori: 1,
            normal_anbu: 1,
        },
        recipeMenu: [
            {
                target: "unique_sasori",
                shortcut: "z"
            }
        ]
    },
    rare_asuma: {
        name: "아스마",
        grade: Grades.RARE,
        recipe: {
            magic_choji: 1,
            normal_naruto: 1,
            normal_yamato: 1,
        },
        recipeMenu: [
            {
                target: "unique_kisame",
                shortcut: "z"
            },
            {
                target: "unique_enma",
                shortcut: "x"
            }
        ]
    },
    rare_karui: {
        name: "카루이",
        grade: Grades.RARE,
        recipe: {
            magic_choji: 1,
            normal_sasuke: 1,
            normal_karin: 1,
        },
        recipeMenu: [
            {
                target: "unique_samui",
                shortcut: "z"
            },
            {
                target: "unique_killerbee",
                shortcut: "x"
            }
        ]
    },
    rare_hinata: {
        name: "히나타",
        grade: Grades.RARE,
        entryVFX: ["rare_hinata_entry"],
        recipe: {
            magic_kiba: 1,
            normal_sai: 1,
            normal_sakura: 1,
        },
        recipeMenu: [
            {
                target: "unique_hinata",
                shortcut: "z"
            },
            {
                target: "unique_neji",
                shortcut: "x"
            },
            {
                target: "unique_kurenai",
                shortcut: "c"
            }
        ]
    },
    rare_kotetsu: {
        name: "코테츠",
        grade: Grades.RARE,
        recipe: {
            magic_shikamaru: 1,
            magic_choji: 1,
            magic_tsunade: 1
        }
    },
    rare_sasuke: {
        name: "사스케 주인2",
        grade: Grades.RARE,
        recipe: {
            magic_sasuke: 1,
            normal_karin: 1,
            normal_kabuto: 1,
        }
    },
    rare_itachi: {
        name: "이타치",
        grade: Grades.RARE,
        entryVFX: ["rare_itachi_entry"],
        title: "암부",
        recipe: {
            magic_sasuke: 2,
            normal_anbu: 1,
        },
        recipeMenu: [
            {
                target: "unique_itachi",
                shortcut: "z"
            }
        ]
    },
    rare_tobi: {
        name: "가면의 남자",
        grade: Grades.RARE,
        recipe: {
            magic_zetsu: 1,
            magic_orochimaru: 1,
            magic_kankuro: 1
        },
        recipeMenu: [
            {
                target: "unique_deidara",
                shortcut: "z"
            }
        ]
    },
    rare_kakuzu: {
        name: "카쿠즈",
        grade: Grades.RARE,
        title: "아카츠키",
        recipe: {
            magic_zetsu: 1,
            magic_choji: 1,
            normal_sasori: 1
        },
        recipeMenu: [
            {
                target: "unique_kakuzu",
                shortcut: "z"
            },
            {
                target: "unique_hidan",
                shortcut: "x"
            }
        ]
    },
    rare_gamaken: {
        name: "가마켄",
        grade: Grades.RARE,
        recipe: {
            magic_jiraiya: 1,
            normal_naruto: 1,
            normal_sakura: 1
        },
        recipeMenu: [
            {
                target: "unique_gamabunta",
                shortcut: "z"
            },
            {
                target: "unique_gamahiro",
                shortcut: "x"
            }
        ]
    },
    rare_katsuyu: {
        name: "카츠유",
        grade: Grades.RARE,
        recipe: {
            magic_tsunade: 2,
            normal_sakura: 1,
        }
    },
    rare_gaara: {
        name: "가아라",
        grade: Grades.RARE,
        recipe: {
            magic_kankuro: 1,
            normal_temari: 1,
            normal_sasori: 1
        },
        recipeMenu: [
            {
                target: "unique_gaara",
                shortcut: "z"
            }
        ]
    },
    rare_haku: {
        name: "하쿠",
        grade: Grades.RARE,
        recipe: {
            magic_juugo: 1,
            magic_orochimaru: 1,
            normal_temari: 1
        },
        recipeMenu: [
            {
                target: "unique_zabuza",
                shortcut: "z"
            }
        ]
    },
    rare_manda: {
        name: "만다",
        grade: Grades.RARE,
        recipe: {
            magic_orochimaru: 1,
            normal_sasuke: 1,
            normal_kabuto: 1
        },
        recipeMenu: [
            {
                target: "unique_orochimaru",
                shortcut: "z"
            }
        ]
    },

    unique_tenten: {
        name: "텐텐",
        grade: Grades.UNIQUE,
        recipe: {
            rare_ningame: 1,
            magic_tsunade: 1,
            normal_temari: 1
        },
        recipeMenu: [
            {
                target: "epic_tenten",
                shortcut: "z"
            }
        ]
    },
    unique_yamato: {
        name: "야마토",
        grade: Grades.UNIQUE,
        title: "뿌리의 닌자",
        recipe: {
            rare_itachi: 1,
            magic_tsunade: 1,
            normal_yamato: 1
        },
        recipeMenu: [
            {
                target: "legend_yamato",
                shortcut: "z"
            }
        ]
    },
    unique_sai: {
        name: "사이",
        grade: Grades.UNIQUE,
        title: "뿌리의 닌자",
        recipe: {
            rare_sasuke: 1,
            magic_juugo: 1,
            normal_sai: 1,
            normal_yamato: 1
        }
    },
    unique_shino: {
        name: "아부라메 시노",
        grade: Grades.UNIQUE,
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            rare_hinata: 1,
            magic_kiba: 1,
            magic_shikamaru: 1,
        },
        recipeMenu: [
            {
                target: "elite_shino",
                shortcut: "z"
            }
        ]
    },
    unique_zetsu: {
        name: "흰 제츠",
        grade: Grades.UNIQUE,
        recipe: {
            rare_suigetsu: 1,
            magic_zetsu: 1,
            normal_karin: 1,
            normal_kabuto: 1,
        },
        recipeMenu: [
            {
                target: "epic_zetsu",
                shortcut: "z"
            }
        ]
    },
    unique_jiraiya: {
        name: "지라이야",
        grade: Grades.UNIQUE,
        title: "호걸",
        recipe: {
            rare_naruto: 1,
            magic_jiraiya: 1,
            magic_tsunade: 1
        }
    },
    unique_nagato: {
        name: "나가토",
        grade: Grades.UNIQUE,
        title: "예언의 아이",
        recipe: {
            rare_katsuyu: 1,
            magic_jiraiya: 2
        },
        recipeMenu: [
            {
                target: "legend_nagato",
                shortcut: "z"
            }
        ]
    },
    unique_kankuro: {
        name: "칸쿠로",
        grade: Grades.UNIQUE,
        title: "흑비기 인형술사",
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            rare_sasori: 1,
            magic_kankuro: 1,
            normal_sasori: 1
        },
        recipeMenu: [
            {
                target: "elite_kankuro",
                shortcut: "z"
            }
        ]
    },
    unique_omoi: {
        name: "오모이",
        grade: Grades.UNIQUE,
        recipe: {
            rare_sasori: 1,
            magic_kankuro: 1,
            normal_anbu: 1,
            normal_naruto: 1
        }
    },
    unique_juugo: {
        name: "쥬고",
        grade: Grades.UNIQUE,
        title: "주인화",
        recipe: {
            rare_sasuke: 1,
            magic_juugo: 2,
            normal_kabuto: 1
        }
    },
    unique_anko: {
        name: "미타라시",
        grade: Grades.UNIQUE,
        title: "앙코",
        recipe: {
            magic_orochimaru: 1,
            magic_sasuke: 1,
            rare_manda: 1,
        }
    },
    unique_naruto: {
        name: "나루토",
        grade: Grades.UNIQUE,
        title: "풍둔 나선수리검",
        recipe: {
            rare_naruto: 1,
            rare_kakuzu: 1
        }
    },
    unique_kushina: {
        name: "우즈마키 쿠시나",
        grade: Grades.UNIQUE,
        recipe: {
            rare_naruto: 1,
            rare_tobi: 1
        },
        recipeMenu: [
            {
                target: "legend_minato",
                shortcut: "z"
            },
            {
                target: "legend_kushina",
                shortcut: "x"
            }
        ],
    },
    unique_shizune: {
        name: "시즈네",
        grade: Grades.UNIQUE,
        recipe: {
            rare_inoichi: 1,
            rare_katsuyu: 1
        },
        recipeMenu: [
            {
                target: "legend_tsunade",
                shortcut: "z"
            }
        ],
    },
    unique_ino: {
        name: "야마나카 이노",
        grade: Grades.UNIQUE,
        recipe: {
            rare_inoichi: 1,
            magic_shikamaru: 1,
            normal_sai: 1
        },
        recipeMenu: [
            {
                target: "epic_ino",
                shortcut: "z"
            }
        ],
    },
    unique_fu: {
        name: "야마나카 후",
        grade: Grades.UNIQUE,
        recipe: {
            rare_inoichi: 1,
            rare_aoba: 1
        }
    },
    unique_sasuke: {
        name: "우치하 사스케",
        grade: Grades.UNIQUE,
        title: "2년 후",
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            rare_suigetsu: 1,
            magic_jiraiya: 1,
            normal_yamato: 1
        },
        recipeMenu: [
            {
                target: "legend_sasuke",
                shortcut: "z"
            }
        ],
    },
    unique_chojuro: {
        name: "쵸쥬로",
        grade: Grades.UNIQUE,
        title: "닌자도 7인방",
        recipe: {
            rare_suigetsu: 1,
            rare_haku: 1
        }
    },
    unique_kakashi: {
        name: "카카시",
        grade: Grades.UNIQUE,
        title: "사륜안",
        recipe: {
            rare_kakashi: 1,
            rare_haku: 1
        },
        recipeMenu: [
            {
                target: "legend_kakashi",
                shortcut: "z"
            }
        ],
    },
    unique_rin: {
        name: "노하라 린",
        grade: Grades.UNIQUE,
        recipe: {
            rare_kakashi: 1,
            rare_tobi: 1
        },
        recipeMenu: [
            {
                target: "legend_tobi",
                shortcut: "z"
            }
        ],
    },
    unique_rocklee: {
        name: "록리",
        grade: Grades.UNIQUE,
        title: "연화",
        recipe: {
            rare_ningame: 1,
            rare_gaara: 1
        },
        recipeMenu: [
            {
                target: "legend_rocklee",
                shortcut: "z"
            },
            {
                target: "legend_guy",
                shortcut: "x"
            },
            {
                target: "elite_gari",
                shortcut: "c"
            }
        ],
    },
    unique_sasori: {
        name: "사소리",
        grade: Grades.UNIQUE,
        title: "3대 카제카게 생체 꼭두각시",
        recipe: {
            rare_sasori: 2
        },
    },
    unique_kisame: {
        name: "호시가키 키사메",
        grade: Grades.UNIQUE,
        title: "아카츠키",
        recipe: {
            rare_asuma: 1,
            rare_itachi: 1
        },
        recipeMenu: [
            {
                target: "elite_kisame",
                shortcut: "z"
            }
        ],
    },
    unique_enma: {
        name: "원후왕",
        grade: Grades.UNIQUE,
        title: "엔마",
        recipe: {
            rare_asuma: 1,
            rare_izumo: 1
        },
        recipeMenu: [
            {
                target: "legend_hiruzen",
                shortcut: "z"
            }
        ],
    },
    unique_samui: {
        name: "사무이",
        grade: Grades.UNIQUE,
        recipe: {
            rare_karui: 1,
            magic_tsunade: 1,
            normal_karin: 1
        },
        recipeMenu: [
            {
                target: "legend_darui",
                shortcut: "z"
            }
        ],
    },
    unique_killerbee: {
        name: "킬러비",
        grade: Grades.UNIQUE,
        title: "8미의 인주력",
        recipe: {
            rare_karui: 1,
            rare_aoba: 1
        },
        recipeMenu: [
            {
                target: "legend_killerbee",
                shortcut: "z"
            },
            {
                target: "misu_gyuki",
                shortcut: "x"
            }
        ],
    },
    unique_hinata: {
        name: "휴우가 히나타",
        grade: Grades.UNIQUE,
        entryVFX: ["unique_hinata_entry"],
        recipe: {
            rare_hinata: 1,
            normal_naruto: 1,
            normal_sai: 1
        }
    },
    unique_neji: {
        name: "휴우가 네지",
        grade: Grades.UNIQUE,
        recipe: {
            rare_hinata: 1,
            magic_sasuke: 1,
            magic_kiba: 1
        }
    },
    unique_kurenai: {
        name: "유우히 쿠레나이",
        grade: Grades.UNIQUE,
        recipe: {
            rare_hinata: 1,
            rare_asuma: 1
        }
    },
    unique_itachi: {
        name: "우치하 이타치",
        grade: Grades.UNIQUE,
        title: "아카츠키",
        entryVFX: ["unique_itachi_entry"],
        recipe: {
            rare_itachi: 1,
            rare_tobi: 1
        },
        recipeMenu: [
            {
                target: "legend_shisui",
                shortcut: "z"
            },
            {
                target: "legend_itachi",
                shortcut: "x"
            }
        ],
    },
    unique_deidara: {
        name: "데이다라",
        grade: Grades.UNIQUE,
        title: "아카츠키",
        recipe: {
            rare_tobi: 1,
            rare_sasuke: 1
        },
        recipeMenu: [
            {
                target: "legend_deidara",
                shortcut: "z"
            }
        ],
    },
    unique_kakuzu: {
        name: "카쿠즈",
        grade: Grades.UNIQUE,
        title: "완전변형",
        recipe: {
            rare_kakuzu: 1,
            rare_kotetsu: 1
        },
        recipeMenu: [
            {
                target: "special_kakuzu",
                shortcut: "z"
            },
            {
                target: "legend_fuu",
                shortcut: "x"
            }
        ],
    },
    unique_hidan: {
        name: "히단",
        grade: Grades.UNIQUE,
        title: "아카츠키",
        recipe: {
            rare_kakuzu: 1,
            rare_izumo: 1
        },
        recipeMenu: [
            {
                target: "epic_hidan",
                shortcut: "z"
            },
            {
                target: "legend_yugito",
                shortcut: "x"
            }
        ],
    },
    unique_gamabunta: {
        name: "가마분타",
        grade: Grades.UNIQUE,
        recipe: {
            rare_gamaken: 2
        }
    },
    unique_gamahiro: {
        name: "가마히로",
        grade: Grades.UNIQUE,
        recipe: {
            rare_gamaken: 1,
            magic_zetsu: 1,
            magic_shikamaru: 1
        }
    },
    unique_gaara: {
        name: "가아라",
        grade: Grades.UNIQUE,
        title: "1미의 인주력",
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            rare_gaara: 1,
            rare_kakashi: 1
        },
        recipeMenu: [
            {
                target: "legend_gaara",
                shortcut: "z"
            },
            {
                target: "misu_shukaku",
                shortcut: "x"
            }
        ],
    },
    unique_zabuza: {
        name: "모모치 자부자",
        grade: Grades.UNIQUE,
        recipe: {
            rare_haku: 1,
            rare_kakashi: 1
        },
        recipeMenu: [
            {
                target: "legend_zabuza",
                shortcut: "z"
            }
        ],
    },
    unique_orochimaru: {
        name: "오로치마루",
        grade: Grades.UNIQUE,
        title: "전설의 3닌자",
        recipe: {
            rare_manda: 1,
            rare_kotetsu: 1
        }
    },

    hidden_sixtails: {
        name: "나루토",
        grade: Grades.HIDDEN,
        title: "6꼬리 해방",
        recipe: {
            unique_naruto: 1,
            unique_nagato: 1
        },
        recipeMenu: [
            {
                target: "elite_naruto",
                shortcut: "z"
            },
            {
                target: "epic_naruto",
                shortcut: "x"
            },
            {
                target: "special_mechanaruto7610",
                shortcut: "c"
            },
            {
                target: "misu_kurama",
                shortcut: "v"
            },
        ],
    },
    hidden_hinata: {
        name: "히나타",
        grade: Grades.HIDDEN,
        entryVFX: ["hidden_hinata_slide"],
        entrySound: "./sounds/hidden_hinata_entry.mp3",
        entryText: "이번엔 내가 널 구해줄 차례야.\n네가 날 바꿔주었어. 그러니까 널 구하기 위해서라면 죽는 것 따위 두렵지 않아!\n나는.. 나루토를 정말 좋아하니까.",
        recipe: {
            unique_hinata: 1,
            unique_shino: 1,
            normal_kabuto: 1
        },
        recipeMenu: [
            {
                target: "epic_hinata",
                shortcut: "z"
            },
            {
                target: "epic_toneri",
                shortcut: "x"
            }
        ],
    },
    hidden_gamakichi: {
        name: "가마키치",
        grade: Grades.HIDDEN,
        recipe: {
            unique_gamabunta: 1,
            unique_gamahiro: 1
        },
        recipeMenu: [
            {
                target: "special_gamakichi",
                shortcut: "z"
            }
        ],
    },
    hidden_jiraiya: {
        name: "지라이야",
        grade: Grades.HIDDEN,
        title: "전설의 3닌자",
        entrySound: "./sounds/hidden_jiraiya_entry.mp3",
        entryVFX: ["hidden_jiraiya_entry"],
        entryText: "딱 좋군. 너희 둘은 여기서 내가 처리한다.",
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            unique_jiraiya: 1,
            unique_gamabunta: 1
        },
        recipeMenu: [
            {
                target: "epic_jiraiya",
                shortcut: "z"
            }
        ],
    },
    hidden_kiba: {
        name: "키바 쌍두랑",
        grade: Grades.HIDDEN,
        recipe: {
            unique_neji: 1,
            unique_kurenai: 1,
            magic_kiba: 1
        },
        recipeMenu: [
            {
                target: "elite_kiba",
                shortcut: "z"
            },
            {
                target: "special_neji",
                shortcut: "x"
            }
        ],
    },
    hidden_kirin: {
        name: "사스케",
        grade: Grades.HIDDEN,
        title: "기린",
        recipe: {
            unique_sasuke: 1,
            unique_itachi: 1
        },
        recipeMenu: [
            {
                target: "limit_sasuke",
                shortcut: "z"
            }
        ],
    },
    hidden_maki: {
        name: "마키",
        grade: Grades.HIDDEN,
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            unique_kakashi: 1,
            unique_gaara: 1
        },
        recipeMenu: [
            {
                target: "elite_pakura",
                shortcut: "z"
            }
        ],
    },
    hidden_hashirama: {
        name: "센쥬 하시라마",
        grade: Grades.HIDDEN,
        title: "1대 호카게",
        recipe: {
            unique_yamato: 1,
            unique_itachi: 1
        },
    },
    hidden_tobirama: {
        name: "센쥬 토비라마",
        grade: Grades.HIDDEN,
        title: "2대 호카게",
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            unique_naruto: 1,
            unique_anko: 1
        },
        recipeMenu: [
            {
                target: "epic_tobirama",
                shortcut: "z"
            },
            {
                target: "epic_hashirama",
                shortcut: "x"
            }
        ],
    },
    hidden_temari: {
        name: "테마리",
        grade: Grades.HIDDEN,
        title: "풍둔술사",
        recipe: {
            unique_tenten: 1,
            unique_kankuro: 1,
            magic_kankuro: 1
        },
        recipeMenu: [
            {
                target: "legend_dodai",
                shortcut: "z"
            },
            {
                target: "elite_temari",
                shortcut: "x"
            }
        ],
    },
    hidden_kurotsuchi: {
        name: "쿠로츠치",
        grade: Grades.HIDDEN,
        title: "3대 츠치카게의 손녀",
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            unique_sai: 1,
            unique_deidara: 1
        },
        recipeMenu: [
            {
                target: "epic_ohnoki",
                shortcut: "z"
            },
            {
                target: "epic_momoshiki",
                shortcut: "x"
            }
        ],
    },
    hidden_akatsuchi: {
        name: "아카츠치",
        grade: Grades.HIDDEN,
        recipe: {
            unique_tenten: 1,
            unique_zetsu: 1
        }
    },
    hidden_kitsuchi: {
        name: "키츠치",
        grade: Grades.HIDDEN,
        recipe: {
            unique_ino: 1,
            unique_omoi: 1
        },
        recipeMenu: [
            {
                target: "elite_ginkaku",
                shortcut: "z"
            },
            {
                target: "special_kinshiki",
                shortcut: "x"
            }
        ],
    },
    hidden_torune: {
        name: "토루네",
        grade: Grades.HIDDEN,
        recipe: {
            unique_shino: 1,
            unique_fu: 1
        }
    },
    hidden_danzo: {
        name: "시무라 단조",
        grade: Grades.HIDDEN,
        recipe: {
            unique_kakashi: 1,
            unique_fu: 1
        }
    },
    hidden_hanzo: {
        name: "도롱뇽의 한조",
        grade: Grades.HIDDEN,
        title: "예토전생",
        recipe: {
            unique_jiraiya: 1,
            unique_anko: 1,
            magic_tsunade: 1
        },
        recipeMenu: [
            {
                target: "elite_mifune",
                shortcut: "z"
            }
        ],
    },
    hidden_orochimaru: {
        name: "오로치마루 백사",
        grade: Grades.HIDDEN,
        recipe: {
            unique_orochimaru: 1,
            unique_juugo: 1
        },
        recipeMenu: [
            {
                target: "elite_orochimaru",
                shortcut: "z"
            }
        ],
    },
    hidden_juugo: {
        name: "쥬고",
        grade: Grades.HIDDEN,
        title: "완전 주인화",
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            unique_juugo: 2
        },
        recipeMenu: [
            {
                target: "epic_orochimaru",
                shortcut: "z"
            },
            {
                target: "limit_kimimaro",
                shortcut: "x"
            }
        ],
    },
    hidden_spy: {
        name: "카부토",
        grade: Grades.HIDDEN,
        title: "오로치마루 세포 이식",
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            unique_anko: 1,
            unique_kurenai: 1
        },
        recipeMenu: [
            {
                target: "legend_kabuto",
                shortcut: "z"
            }
        ],
    },
    hidden_ao: {
        name: "아오",
        grade: Grades.HIDDEN,
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            unique_chojuro: 1,
            unique_kisame: 1
        },
        recipeMenu: [
            {
                target: "epic_terumi",
                shortcut: "z"
            }
        ],
    },
    hidden_shii: {
        name: "시이",
        grade: Grades.HIDDEN,
        recipe: {
            unique_killerbee: 1,
            unique_omoi: 1
        }
    },
    hidden_sasori: {
        name: "사소리",
        grade: Grades.HIDDEN,
        title: "모래마을의 붉은전갈",
        recipe: {
            unique_sasori: 1,
            unique_kankuro: 1
        },
        recipeMenu: [
            {
                target: "legend_chiyo",
                shortcut: "z"
            }
        ],
    },
    hidden_ninjado: {
        name: "안개마을 닌자도 7인방",
        grade: Grades.HIDDEN,
        recipe: {
            unique_zabuza: 1,
            unique_chojuro: 1,
            unique_rocklee: 1
        },
        recipeMenu: [
            {
                target: "hidden_ninjado_zabuza",
                shortcut: "q"
            },
            {
                target: "hidden_ninjado_mangetsu",
                shortcut: "w"
            },
            {
                target: "hidden_ninjado_ameyuri",
                shortcut: "e"
            },
            {
                target: "hidden_ninjado_jinin",
                shortcut: "r"
            },
            {
                target: "hidden_ninjado_jinpachi",
                shortcut: "z"
            },
            {
                target: "hidden_ninjado_kushimaru",
                shortcut: "x"
            },
            {
                target: "hidden_ninjado_fuguki",
                shortcut: "c"
            }
        ],
    },
    hidden_ninjado_zabuza: {
        name: "모모치 자부자",
        grade: Grades.HIDDEN,
        title: "예토전생",
        recipe: {
            hidden_ninjado: 1
        }
    },
    hidden_ninjado_mangetsu: {
        name: "호즈키 만게츠",
        grade: Grades.HIDDEN,
        title: "예토전생",
        recipe: {
            hidden_ninjado: 1
        }
    },
    hidden_ninjado_ameyuri: {
        name: "링고 아메유리",
        grade: Grades.HIDDEN,
        title: "예토전생",
        recipe: {
            hidden_ninjado: 1
        }
    },
    hidden_ninjado_jinin: {
        name: "아케비노 지닌",
        grade: Grades.HIDDEN,
        title: "예토전생",
        recipe: {
            hidden_ninjado: 1
        }
    },
    hidden_ninjado_jinpachi: {
        name: "무나시 진파치",
        grade: Grades.HIDDEN,
        title: "예토전생",
        recipe: {
            hidden_ninjado: 1
        }
    },
    hidden_ninjado_kushimaru: {
        name: "쿠리아라레 쿠시마루",
        grade: Grades.HIDDEN,
        title: "예토전생",
        recipe: {
            hidden_ninjado: 1
        }
    },
    hidden_ninjado_fuguki: {
        name: "스이카잔 후구키",
        grade: Grades.HIDDEN,
        title: "예토전생",
        recipe: {
            hidden_ninjado: 1
        }
    },

    // ------------------------------------
    // LEGEND
    // ------------------------------------

    legend_kushina: {
        name: "우즈마키 쿠시나",
        grade: Grades.LEGEND,
        title: "영혼체",
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            unique_kushina: 1,
            unique_naruto: 1,
            unique_jiraiya: 1
        },
        recipeMenu: [
            {
                target: "limit_kushina",
                shortcut: "z"
            }
        ],
    },
    legend_minato: {
        name: "나미카제 미나토",
        grade: Grades.LEGEND,
        entrySound: "./sounds/legend_minato_entry.mp3",
        entryText: "널 구하러 왔어",
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            unique_kushina: 1,
            unique_killerbee: 1,
            unique_enma: 1
        },
        recipeMenu: [
            {
                target: "epic_minato",
                shortcut: "z"
            }
        ],
    },
    legend_hiruzen: {
        name: "사루토비 히루젠",
        grade: Grades.LEGEND,
        title: "3대 호카게",
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            unique_enma: 1,
            unique_kurenai: 1,
            unique_orochimaru: 1
        },
        recipeMenu: [
            {
                target: "epic_hiruzen",
                shortcut: "z"
            },
            {
                target: "limit_iruka",
                shortcut: "x"
            }
        ],
    },
    legend_tsunade: {
        name: "츠나데",
        grade: Grades.LEGEND,
        title: "창조재생",
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            unique_shizune: 1,
            hidden_hashirama: 1,
        },
        recipeMenu: [
            {
                target: "epic_tsunade",
                shortcut: "z"
            },
            {
                target: "epic_sai",
                shortcut: "x"
            }
        ],
    },
    legend_kakashi: {
        name: "카카시",
        grade: Grades.LEGEND,
        title: "카무이",
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            unique_kakashi: 1,
            unique_zabuza: 1,
            unique_rin: 1
        },
        recipeMenu: [
            {
                target: "epic_kakashi",
                shortcut: "z"
            }
        ],
    },
    legend_guy: {
        name: "마이트 가이",
        grade: Grades.LEGEND,
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            unique_rocklee: 1,
            unique_neji: 1,
            unique_tenten: 1
        },
        recipeMenu: [
            {
                target: "epic_guy",
                shortcut: "z"
            }
        ],
    },
    legend_rocklee: {
        name: "록 리",
        grade: Grades.LEGEND,
        title: "6문 경문 해방",
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            unique_rocklee: 1,
            unique_neji: 1,
            unique_gaara: 1
        },
        recipeMenu: [
            {
                target: "special_rocklee",
                shortcut: "z"
            }
        ],
    },
    legend_choji: {
        name: "아키미치 쵸지",
        grade: Grades.LEGEND,
        title: "각성",
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            magic_shikamaru: 1,
            unique_sai: 1,
            unique_nagato: 1,
            rare_asuma: 1,
            rare_kotetsu: 1
        },
        recipeMenu: [
            {
                target: "elite_kinkaku",
                shortcut: "z"
            }
        ],
    },
    legend_shikamaru: {
        name: "나라 시카마루",
        grade: Grades.LEGEND,
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            unique_hidan: 1,
            unique_kakuzu: 1,
            magic_shikamaru: 2,
            rare_katsuyu: 1
        },
        recipeMenu: [
            {
                target: "epic_inoshikacho",
                shortcut: "z"
            }
        ],
    },
    legend_yamato: {
        name: "야마토",
        grade: Grades.LEGEND,
        title: "호카게 직속암부",
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            unique_yamato: 1,
            unique_sai: 1,
            unique_shizune: 1
        }
    },
    legend_madara: {
        name: "우치하 마다라",
        grade: Grades.LEGEND,
        title: "예토전생",
        recipe: {
            special_kabuto: 1,
            unique_naruto: 1,
        },
        recipeMenu: [
            {
                target: "epic_madara_rebirth",
                shortcut: "z"
            },
            {
                target: "epic_madara_susanoo",
                shortcut: "x"
            }
        ],
    },
    legend_sasuke: {
        name: "사스케",
        grade: Grades.LEGEND,
        title: "스사노오 1단계",
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            unique_sasuke: 1,
            unique_chojuro: 1,
            unique_zetsu: 1
        },
        recipeMenu: [
            {
                target: "epic_sasuke",
                shortcut: "z"
            }
        ],
    },
    legend_shisui: {
        name: "우치하 시스이",
        grade: Grades.LEGEND,
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            unique_itachi: 1,
            hidden_danzo: 1,
        },
        recipeMenu: [
            {
                target: "epic_shisui",
                shortcut: "z"
            }
        ],
    },
    legend_itachi: {
        name: "이타치",
        grade: Grades.LEGEND,
        title: "스사노오 1단계",
        entryVFX: ["legend_itachi_entry"],
        entrySound: "./sounds/legend_itachi_entry.mp3",
        entryText: "사스케, 용서해라\n이게 마지막이다...",
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            unique_itachi: 1,
            hidden_kirin: 1,
        },
        recipeMenu: [
            {
                target: "epic_itachi",
                shortcut: "z"
            }
        ],
    },
    legend_nagato: {
        name: "나가토",
        grade: Grades.LEGEND,
        title: "외도 : 7번째 페인",
        recipe: {
            unique_nagato: 1,
            hidden_hanzo: 1,
            magic_zetsu: 1
        },
        recipeMenu: [
            {
                target: "elite_gedo",
                shortcut: "z"
            },
            {
                target: "epic_konan",
                shortcut: "x"
            },
            {
                target: "epic_pain",
                shortcut: "c"
            }
        ],
    },
    legend_killerbee: {
        name: "킬러비",
        grade: Grades.LEGEND,
        title: "미수화",
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            unique_killerbee: 1,
            unique_samui: 1,
            unique_kisame: 1
        }
    },
    legend_tobi: {
        name: "토비",
        grade: Grades.LEGEND,
        title: "달의 눈 계획",
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            unique_rin: 1,
            hidden_torune: 1,
        },
        recipeMenu: [
            {
                target: "epic_obito",
                shortcut: "z"
            }
        ],
    },
    legend_zabuza: {
        name: "모모치 자부자",
        grade: Grades.LEGEND,
        title: "안개마을의 살인귀",
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            unique_zabuza: 1,
            unique_rocklee: 1,
            unique_sasuke: 1
        },
        recipeMenu: [
            {
                target: "elite_haku",
                shortcut: "z"
            }
        ],
    },
    legend_deidara: {
        name: "데이다라",
        grade: Grades.LEGEND,
        title: "예토전생",
        recipe: {
            unique_deidara: 1,
            hidden_akatsuchi: 1,
        }
    },
    legend_kabuto: {
        name: "카부토",
        grade: Grades.LEGEND,
        title: "전장의 지배자",
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            hidden_spy: 1,
            unique_sasori: 1,
        },
        recipeMenu: [
            {
                target: "elite_guren",
                shortcut: "z"
            },
            {
                target: "epic_kabuto",
                shortcut: "x"
            }
        ],
    },
    legend_chiyo: {
        name: "치요 할멈",
        grade: Grades.LEGEND,
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            hidden_sasori: 1,
            unique_orochimaru: 1,
        }
    },
    legend_gaara: {
        name: "가아라",
        grade: Grades.LEGEND,
        title: "카제카게",
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            unique_gaara: 1,
            unique_neji: 1,
            unique_juugo: 1
        },
        recipeMenu: [
            {
                target: "epic_gaara",
                shortcut: "z"
            },
            {
                target: "elite_rasa",
                shortcut: "x"
            }
        ],
    },
    legend_darui: {
        name: "다루이",
        grade: Grades.LEGEND,
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            unique_samui: 1,
            unique_omoi: 1,
            rare_karui: 1,
            rare_kakashi: 1
        },
        recipeMenu: [
            {
                target: "epic_killera",
                shortcut: "z"
            }
        ],
    },
    legend_dodai: {
        name: "도다이",
        grade: Grades.LEGEND,
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            hidden_temari: 1,
            unique_naruto: 1,
        }
    },
    legend_yugito: {
        name: "니이 유키토",
        grade: Grades.LEGEND,
        title: "2미의 인주력",
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            unique_hidan: 1,
            special_tobi: 1,
        },
        recipeMenu: [
            {
                target: "misu_matatabi",
                shortcut: "z"
            }
        ],
    },
    legend_yagura: {
        name: "야구라",
        grade: Grades.LEGEND,
        title: "3미의 인주력",
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            special_tobi: 1,
            unique_rin: 1,
        },
        recipeMenu: [
            {
                target: "misu_isobu",
                shortcut: "z"
            }
        ],
    },
    legend_roshi: {
        name: "로우시",
        grade: Grades.LEGEND,
        title: "4미의 인주력",
        recipe: {
            special_tobi: 1,
            unique_kisame: 1,
        },
        recipeMenu: [
            {
                target: "misu_songoku",
                shortcut: "z"
            }
        ],
    },
    legend_han: {
        name: "한",
        grade: Grades.LEGEND,
        title: "5미의 인주력",
        traits: [
            UnitTraits.STUN_SINGLE
        ],
        recipe: {
            special_tobi: 1,
            unique_itachi: 1,
        },
        recipeMenu: [
            {
                target: "misu_kokuo",
                shortcut: "z"
            }
        ],
    },
    legend_utakata: {
        name: "우타카타",
        grade: Grades.LEGEND,
        title: "6미의 인주력",
        recipe: {
            special_tobi: 1,
            unique_nagato: 1,
        },
        recipeMenu: [
            {
                target: "misu_saiken",
                shortcut: "z"
            }
        ],
    },
    legend_fuu: {
        name: "후우",
        grade: Grades.LEGEND,
        title: "7미의 인주력",
        recipe: {
            unique_kakuzu: 1,
            special_tobi: 1,
        },
        recipeMenu: [
            {
                target: "misu_chomei",
                shortcut: "z"
            }
        ],
    },

    // ------------------------------------
    // ELITE
    // ------------------------------------
    elite_gari: {
        name: "가리",
        grade: Grades.ELITE,
        title: "폭둔",
        entrySound: "./sounds/elite_gari_entry.mp3",
        entryText: "어서 도망치는게 좋을거야... 그렇지 않으면 펑 터질테니까...",
        traits: [
            UnitTraits.STUN_AOE_MAIN,
            UnitTraits.ARMORSHRED_GARIPAKURA,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            unique_rocklee: 1,
            legend_deidara: 1,
            special_kabuto: 1,
            normal_sakura: 2
        }
    },
    elite_pakura: {
        name: "파쿠라",
        grade: Grades.ELITE,
        title: "작둔",
        entrySound: "./sounds/elite_pakura_entry.mp3",
        entryText: "아이들은 자신이 다치지 않으면 습득하지 못하지...\n그래서 그 기회를 주고 싶어졌어. 미래를 바꿀 지도 모를 기회를...",
        traits: [
            UnitTraits.STUN_AOE_MAIN,
            UnitTraits.ARMORSHRED_GARIPAKURA,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            hidden_maki: 1,
            legend_zabuza: 1,
            special_kabuto: 1
        }
    },
    elite_shino: {
        name: "시노",
        grade: Grades.ELITE,
        title: "벌레술사",
        entrySound: "./sounds/elite_shino_entry.mp3",
        entryText: "봐주지 않는다. 그것이 상대에 대한 예의다.",
        traits: [
            UnitTraits.STUN_AOE_MAIN,
            UnitTraits.ARMORSHRED_KIBASHINO,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            unique_shino: 1,
            hidden_temari: 1,
            legend_tobi: 1
        }
    },
    elite_kiba: {
        name: "키바",
        grade: Grades.ELITE,
        title: "삼두랑",
        entrySound: "./sounds/elite_kiba_entry.mp3",
        entryText: "헤헷... 간만에 피가 끓는군!",
        traits: [
            UnitTraits.STUN_AOE_MAIN,
            UnitTraits.ARMORSHRED_KIBASHINO,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            hidden_kiba: 1,
            hidden_hinata: 1,
            unique_shino: 1,
            unique_sasuke: 1,
            magic_kankuro: 1
        }
    },
    elite_haku: {
        name: "하쿠",
        grade: Grades.ELITE,
        title: "마경빙정",
        entrySound: "./sounds/elite_haku_entry.mp3",
        entryText: "흩날리는 불똥은 털어내야지요...",
        traits: [
            UnitTraits.STUN_SINGLE,
            UnitTraits.ARMORSHRED_HAKUGUREN,
            UnitTraits.SLOW_CONFUSION,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            legend_zabuza: 1,
            legend_kakashi: 1,
        }
    },
    elite_guren: {
        name: "구렌",
        grade: Grades.ELITE,
        title: "정둔술사",
        entrySound: "./sounds/elite_guren_entry.mp3",
        entryText: "용서 받을 수 있을까?\n어머니를 죽인게 나란걸 알면..유키마루는..!",
        traits: [
            UnitTraits.STUN_SINGLE,
            UnitTraits.ARMORSHRED_HAKUGUREN,
            UnitTraits.SLOW_CONFUSION,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            legend_kabuto: 1,
            hidden_hinata: 1,
            unique_gamahiro: 1,
            unique_shizune: 1
        }
    },
    elite_gengetsu: {
        name: "호즈키 겐게츠",
        grade: Grades.ELITE,
        title: "2대 미즈카게",
        entrySound: "./sounds/elite_gengetsu_entry.mp3",
        entryText: "내 술법은 진짜 보통이 아니니까 주의해둬라! 진짜로!",
        traits: [
            UnitTraits.STUN_SINGLE,
            UnitTraits.ARMORSHRED_MUGEN,
            UnitTraits.SLOW_CONFUSION,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            special_kabuto: 1,
            hidden_ao: 1,
            legend_zabuza: 1
        }
    },
    elite_muu: {
        name: "무우",
        grade: Grades.ELITE,
        title: "2대 츠치카게",
        entrySound: "./sounds/elite_muu_entry.mp3",
        entryText: "내게 깃든 진정한 힘을 여기서 보여주마!",
        traits: [
            UnitTraits.ARMORSHRED_MUGEN,
            UnitTraits.SLOW_CONFUSION,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            special_kabuto: 1,
            legend_dodai: 1,
            rare_gaara: 1,
            rare_izumo: 1,
            rare_kotetsu: 1
        }
    },
    elite_rasa: {
        name: "라사",
        grade: Grades.ELITE,
        title: "4대 카제카게",
        entrySound: "./sounds/elite_rasa_entry.mp3",
        entryText: "와라... 네 가치를 내가 직접 확인해보마",
        traits: [
            UnitTraits.ARMORSHRED_RASA3RDA,
            UnitTraits.SLOW_BINDING,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            legend_gaara: 1,
            hidden_temari: 1,
            special_kabuto: 1,
        }
    },
    elite_3rda: {
        name: "3대 라이카게",
        grade: Grades.ELITE,
        entrySound: "./sounds/elite_3rda_entry.mp3",
        entryText: "몇 명이 와도 나를 막을 수는 없다!!",
        traits: [
            UnitTraits.ARMORSHRED_RASA3RDA,
            UnitTraits.SLOW_BINDING,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            special_kabuto: 1,
            legend_dodai: 1,
            unique_killerbee: 1,
            normal_naruto: 2
        }
    },
    elite_kinkaku: {
        name: "금은형제",
        grade: Grades.ELITE,
        title: "킨카쿠",
        entrySound: "./sounds/elite_kinkaku_entry.mp3",
        entryText: "킨카쿠: 가자, 은각! // 긴카쿠: 알았어, 금각...!",
        traits: [
            UnitTraits.SLOW_BINDING,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            legend_choji: 1,
            hidden_tobirama: 1,
            unique_tenten: 1,
        }
    },
    elite_ginkaku: {
        name: "금은형제",
        grade: Grades.ELITE,
        title: "긴카쿠",
        entrySound: "./sounds/elite_ginkaku_entry.mp3",
        entryText: "킨카쿠: 가자, 은각! // 긴카쿠: 알았어, 금각...!",
        traits: [
            UnitTraits.SLOW_CONFUSION,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            hidden_kitsuchi: 1,
            legend_kabuto: 1,
            unique_samui: 1,
        }
    },
    elite_naruto: {
        name: "나루토",
        grade: Grades.ELITE,
        title: "선인모드",
        entrySound: "./sounds/elite_naruto_entry.mp3",
        entryText: "나야말로! 묘목산의 두꺼비 선인 우즈마키 나루토님이다!!!",
        traits: [
            UnitTraits.BOSS_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            hidden_sixtails: 1,
            hidden_jiraiya: 1,
            hidden_gamakichi: 1,
            rare_katsuyu: 1
        }
    },
    elite_mifune: {
        name: "미후네",
        grade: Grades.ELITE,
        title: "사무라이의 군주",
        entrySound: "./sounds/elite_mifune_entry.mp3",
        entryText: "나의 신념! 보여주마!!!",
        traits: [
            UnitTraits.BOSS_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            hidden_hanzo: 1,
            hidden_orochimaru: 1,
            hidden_danzo: 1,
        }
    },
    elite_orochimaru: {
        name: "오로치마루",
        grade: Grades.ELITE,
        title: "야마타의 술",
        entrySound: "./sounds/elite_orochimaru_entry.mp3",
        entryText: "누구도 날 막을수는 없어...",
        traits: [
            UnitTraits.BOSS_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            hidden_orochimaru: 1,
            unique_anko: 1,
            legend_itachi: 1,
            rare_katsuyu: 1,
        }
    },
    elite_gedo: {
        name: "외도마상",
        grade: Grades.ELITE,
        title: "미수 차크라",
        entrySound: "./sounds/elite_gedo_entry.mp3",
        entryText: "쿠오오오오!!!!!!!!!!",
        traits: [
            UnitTraits.STUN_SINGLE,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            legend_nagato: 1,
            legend_choji: 1,
        },
        recipeMenu: [
            {
                target: "epic_tentails",
                shortcut: "z"
            }
        ],
    },
    elite_kankuro: {
        name: "칸쿠로",
        grade: Grades.ELITE,
        title: "사소리",
        entrySound: "./sounds/elite_kankuro_entry.mp3",
        entryText: "흑비기는 누구도 막을 수 없다!",
        traits: [
            UnitTraits.STUN_SINGLE,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            unique_kankuro: 1,
            legend_gaara: 1,
            legend_chiyo: 1,
        }
    },
    elite_temari: {
        name: "테마리",
        grade: Grades.ELITE,
        title: "모래 마을의 고귀한 바람",
        entrySound: "./sounds/elite_temari_entry.mp3",
        entryText: "격풍을 타고... 이 세상 끝까지 날아가버려라!", 
        traits: [
            UnitTraits.STUN_SINGLE,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            hidden_temari: 1,
            legend_shikamaru: 1,
            unique_gaara: 1
        }
    },
    elite_kisame: {
        name: "키사메",
        grade: Grades.ELITE,
        title: "완전변형",
        entrySound: "./sounds/elite_kisame_entry.mp3",
        entryText: "저항은 무의미합니다. 제 앞에선 말이죠.. 크큭",
        traits: [
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            unique_kisame: 1,
            hidden_shii: 1,
            legend_killerbee: 1
        }
    },


    // ------------------------------------
    // EPIC
    // ------------------------------------

    epic_itachi: {
        name: "우치하 이타치",
        grade: Grades.EPIC,
        title: "스사노오 3단계",
        entrySound: "./sounds/epic_itachi_entry.mp3",
        entryText: "적어도 고통스럽지 않게 죽여주마.",
        traits: [
            UnitTraits.STUN_AOE_MAIN,
            UnitTraits.ARMORSHRED_ITACHI,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            legend_itachi: 1,
            legend_nagato: 1,
            legend_killerbee: 1
        },
        recipeMenu: [
            {
                target: "infinity_itachi",
                shortcut: "z"
            }
        ]
    },
    epic_shisui: {
        name: "우치하 시스이",
        grade: Grades.EPIC,
        title: "스사노오 3단계",
        entrySound: "./sounds/epic_shisui_entry.mp3",
        entryText: "비장의 수를 꺼내볼까...!",
        traits: [
            UnitTraits.STUN_SINGLE,
            UnitTraits.STUN_AOE_MAIN,
            UnitTraits.ARMORSHRED_SHISUI,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            legend_shisui: 1,
            legend_itachi: 1,
            legend_hiruzen: 1
        },
        recipeMenu: [
            {
                target: "infinity_shisui",
                shortcut: "z"
            }
        ]
    },
    epic_sasuke: {
        name: "우치하 사스케",
        grade: Grades.EPIC,
        title: "스사노오 3단계",
        entrySound: "./sounds/epic_sasuke_entry.mp3",
        entryText: "내 눈에 비치는 모든 것이 복수의 대상이다.",
        traits: [
            UnitTraits.STUN_SINGLE,
            UnitTraits.SLOW_BINDING,
            UnitTraits.ARMORSHRED_SASUKE,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            legend_sasuke: 1,
            hidden_kirin: 1,
            hidden_danzo: 1,
            hidden_juugo: 1
        },
        recipeMenu: [
            {
                target: "infinity_sasuke",
                shortcut: "z"
            }
        ]
    },
    epic_guy: {
        name: "마이트 가이",
        grade: Grades.EPIC,
        title: "경문해제",
        entrySound: "./sounds/epic_guy_entry.mp3",
        entryText: "타올라라! 서로의 열혈을 부딪히는 거다!!",
        traits: [
            UnitTraits.SLOW_PARALYSIS,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.PHYSICAL_DAMAGE
        ],
        recipe: {
            legend_guy: 1,
            elite_kisame: 1
        },
        recipeMenu: [
            {
                target: "infinity_guy",
                shortcut: "z"
            }
        ]
    },
    epic_obito: {
        name: "우치하 오비토",
        grade: Grades.EPIC,
        title: "윤회안",
        entrySound: "./sounds/epic_obito_entry.mp3",
        entryText: "네가 말하는 희망 따윈 존재하지 않아...",
        traits: [
            UnitTraits.SLOW_PARALYSIS,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.PHYSICAL_DAMAGE
        ],
        recipe: {
            legend_tobi: 1,
            legend_guy: 1,
            legend_minato: 1
        },
        recipeMenu: [
            {
                target: "infinity_obito",
                shortcut: "z"
            }
        ],
    },
    epic_tobirama: {
        name: "센쥬 토비라마",
        grade: Grades.EPIC,
        title: "호승기폭찰",
        entrySound: "./sounds/epic_tobirama_entry.mp3",
        entryText: "새로운 시대를 짊어지는 건 젊은 불의 의지들이다!!",
        traits: [
            UnitTraits.SLOW_DULL,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.PHYSICAL_DAMAGE
        ],
        recipe: {
            hidden_tobirama: 1,
            elite_naruto: 1,
            rare_gamaken: 1
        }
    },
    epic_kakashi: {
        name: "하타케 카카시",
        grade: Grades.EPIC,
        title: "닌자연합군 1대장",
        entrySound: "./sounds/epic_kakashi_entry.mp3",
        entryText: "네 미래는... 죽음이다.",
        traits: [
            UnitTraits.SLOW_DULL,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.PHYSICAL_DAMAGE
        ],
        recipe: {
            legend_kakashi: 1,
            legend_choji: 1,
            legend_tobi: 1,
        },
        recipeMenu: [
            {
                target: "infinity_kakashi",
                shortcut: "z"
            }
        ],
    },
    epic_inoshikacho: {
        name: "이노시카쵸",
        grade: Grades.EPIC,
        title: "콤비네이션",
        entrySound: "./sounds/epic_inoshikacho_entry.mp3",
        entryText: "이노: 우리들 제 10반은 이노시카쵸 콤비네이션으로 간다!\n쵸지: 포메이션 E다!\n시카마루: 중급닌자 시험도 아니고 반을 나눠서 할 필요는 없잖아...",
        traits: [
            UnitTraits.SLOW_DULL,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.PHYSICAL_DAMAGE
        ],
        recipe: {
            legend_shikamaru: 1,
            legend_choji: 1,
            unique_ino: 1,
            etc_chakra_minus: 1
        }
    },
    epic_konan: {
        name: "코난",
        grade: Grades.EPIC,
        title: "천사",
        entrySound: "./sounds/epic_konan_entry.mp3",
        entryText: "평화의 다리... 난 그들을 지탱하는 기둥이 되겠어...!",
        traits: [
            UnitTraits.STUN_AOE_SUB,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.PHYSICAL_DAMAGE
        ],
        recipe: {
            legend_nagato: 1,
            hidden_sasori: 1,
            hidden_jiraiya: 1,
            special_tobi: 1
        }
    },
    epic_momoshiki: {
        name: "오오츠츠키 모모시키",
        grade: Grades.EPIC,
        title: "붉은 열매 단을 연성하는 자",
        entrySound: "./sounds/epic_momoshiki_entry.mp3",
        entryText: "재미있군... 이 별에 사는 놈들은...",
        traits: [
            UnitTraits.SLOW_POISON,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.PHYSICAL_DAMAGE
        ],
        recipe: {
            hidden_kurotsuchi: 1,
            legend_yamato: 1,
            legend_darui: 1,
            unique_chojuro: 1
        },
        recipeMenu: [
            {
                target: "infinity_momoshiki",
                shortcut: "z"
            }
        ],
    },
    epic_kabuto: {
        name: "카부토",
        grade: Grades.EPIC,
        title: "선인모드",
        entrySound: "./sounds/epic_kabuto_entry.mp3",
        entryText: "나는 뱀 허물을 벗고 용으로 승화한거다!!!",
        traits: [
            UnitTraits.STUN_AOE_SUB,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            legend_kabuto: 1,
            hidden_orochimaru: 1,
            hidden_kiba: 1,
            unique_sasuke: 1
        }
    },
    epic_sakura: {
        name: "사쿠라",
        grade: Grades.EPIC,
        title: "백호의 술",
        entrySound: "./sounds/epic_sakura_entry.mp3",
        entryText: "자신의 길은 스스로 걷겠어! 그러기 위해 난 강해졌어!",
        traits: [
            UnitTraits.BUFF,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.PHYSICAL_DAMAGE
        ],
        recipe: {
            normal_sakura: 1,
            legend_chiyo: 1,
            legend_sasuke: 1,
            hidden_gamakichi: 1
        },
        recipeMenu: [
            {
                target: "infinity_sakura",
                shortcut: "z"
            }
        ],
    },
    epic_tsunade: {
        name: "츠나데",
        grade: Grades.EPIC,
        title: "백호의 술",
        entrySound: "./sounds/epic_tsunade_entry.mp3",
        entryText: "마을을 통솔하고 지키고 그리고 키운다! 그것이 호카게의 의지다!",
        traits: [
            UnitTraits.BUFF,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.PHYSICAL_DAMAGE
        ],
        recipe: {
            legend_tsunade: 1,
            legend_shikamaru: 1,
            etc_chakra_plus: 1
        }
    },
    epic_madara_rebirth: {
        name: "우치하 마다라",
        grade: Grades.EPIC,
        title: "윤회천생",
        entrySound: "./sounds/epic_madaraRebirth_entry.mp3",
        entryText: "절망해라. 이게 우치하 마다라... 신의 힘이다.",
        traits: [
            UnitTraits.BOSS_DAMAGE,
            UnitTraits.PHYSICAL_DAMAGE
        ],
        recipe: {
            legend_madara: 1,
            legend_tobi: 1,
            hidden_tobirama: 1,
            unique_zetsu: 1
        },
        recipeMenu: [
            {
                target: "immortal_madara",
                shortcut: "z"
            }
        ],
    },
    epic_hiruzen: {
        name: "사루토비 히루젠",
        grade: Grades.EPIC,
        title: "예토전생",
        entrySound: "./sounds/epic_hiruzen_entry.mp3",
        entryText: "과거도 미래도 전부 젊은 불의 의지들을 위해 !",
        traits: [
            UnitTraits.BOSS_DAMAGE,
            UnitTraits.PHYSICAL_DAMAGE
        ],
        recipe: {
            legend_hiruzen: 1,
            legend_yamato: 1,
            legend_shisui: 1
        }
    },
    epic_sai: {
        name: "사이",
        grade: Grades.EPIC,
        title: "호시탐탄",
        entrySound: "./sounds/epic_sai_entry.mp3",
        entryText: "내게도 '마음'이 있어! 이제 '분노'를 억누르진 않겠어!!",
        traits: [
            UnitTraits.BOSS_DAMAGE,
            UnitTraits.PHYSICAL_DAMAGE
        ],
        recipe: {
            legend_tsunade: 1,
            legend_kakashi: 1,
            hidden_danzo: 1,
            unique_ino: 1
        }
    },
    epic_tentails: {
        name: "10미",
        grade: Grades.EPIC,
        title: "모든 미수들의 집합체",
        entrySound: "./sounds/epic_tentails_entry.mp3",
        entryText: "신수를... 십미를... 전부 집어삼켜라...",
        traits: [
            UnitTraits.SLOW_PARALYSIS,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            elite_gedo: 1,
            hidden_gamakichi: 1,
            unique_rocklee: 1
        }
    },
    epic_ohnoki: {
        name: "오오노키",
        grade: Grades.EPIC,
        title: "3대 츠치카게",
        entrySound: "./sounds/epic_ohnoki_entry.mp3",
        entryText: "이것이 천칭의 오오노키! 제대로 눈에 새겨둬라!",
        traits: [
            UnitTraits.STUN_SINGLE,
            UnitTraits.SLOW_PARALYSIS,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            hidden_kurotsuchi: 1,
            hidden_akatsuchi: 1,
            hidden_kitsuchi: 1,
            legend_dodai: 1
        },
        recipeMenu: [
            {
                target: "infinity_kurotsuchi",
                shortcut: "z"
            }
        ]
    },
    epic_jiraiya: {
        name: "지라이야",
        grade: Grades.EPIC,
        title: "선인모드",
        //entryVFX: ["epic_jiraiya_entry", "epic_jiraiya_fire", "epic_jiraiya_aura"],
        entrySound: "./sounds/epic_jiraiya_entry.mp3",
        entryText: "묘목산의 두꺼비 선인! 지라이야님은 날 말하는 거다!",
        traits: [
            UnitTraits.SLOW_PARALYSIS,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            hidden_jiraiya: 1,
            legend_tsunade: 1,
            legend_guy: 1,
            unique_enma: 1
        },
        recipeMenu: [
            {
                target: "infinity_kashin",
                shortcut: "z"
            }
        ]
    },
    epic_killera: {
        name: "킬러에이",
        grade: Grades.EPIC,
        title: "4대 라이카게",
        entrySound: "./sounds/epic_killerA_entry.mp3",
        entryText: "천하무쌍! 그것이 4대 라이카게다!!",
        traits: [
            UnitTraits.SLOW_DULL,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            legend_darui: 1,
            legend_killerbee: 1,
            hidden_shii: 1,
            unique_gaara: 1
        }
    },
    epic_naruto: {
        name: "나루토",
        grade: Grades.EPIC,
        title: "미수화",
        entrySound: "./sounds/epic_naruto_entry.mp3",
        entryText: "우리는 지지않아!! 그렇지, 쿠라마!!",
        traits: [
            UnitTraits.SLOW_DULL,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            hidden_sixtails: 1,
            legend_minato: 1,
            legend_kushina: 1,
            rare_hinata: 1
        },
        recipeMenu: [
            {
                target: "infinity_naruto",
                shortcut: "z"
            }
        ],
    },
    epic_terumi: {
        name: "테루미메이",
        grade: Grades.EPIC,
        title: "5대 미즈카게",
        entrySound: "./sounds/epic_terumi_entry.mp3",
        entryText: "이 광경은 언제봐도 마음이 아프지만... 사라져라...",
        traits: [
            UnitTraits.SLOW_DULL,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            hidden_ao: 1,
            legend_zabuza: 1,
            legend_tsunade: 1,
            rare_gaara: 1,
            normal_karin: 1
        }
    },
    epic_gaara: {
        name: "가아라",
        grade: Grades.EPIC,
        title: "닌자 연합군 연대장",
        entrySound: "./sounds/epic_gaara_entry.mp3",
        entryText: "있는 것은 그저 '닌자' 뿐이다!!",
        traits: [
            UnitTraits.STUN_SINGLE,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            legend_gaara: 1,
            legend_kakashi: 1,
            legend_chiyo: 1
        },
        recipeMenu: [
            {
                target: "infinity_gaara",
                shortcut: "z"
            }
        ],
    },
    epic_toneri: {
        name: "오오츠츠키 토네리",
        grade: Grades.EPIC,
        title: "하무라의 자손",
        entrySound: "./sounds/epic_toneri_entry.mp3",
        entryText: "느껴진다. 느껴져! 눈의 태동이. 곧 태어난다. 완전한 전생안이 ..!!",
        traits: [
            UnitTraits.STUN_SINGLE,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            hidden_hinata: 1,
            hidden_kirin: 1,
            hidden_sasori: 1,
            legend_kakashi: 1
        },
        recipeMenu: [
            {
                target: "infinity_toneri",
                shortcut: "z"
            }
        ],
    },
    epic_madara_susanoo: {
        name: "우치하 마다라",
        grade: Grades.EPIC,
        title: "스사노오 3단계",
        entrySound: "./sounds/epic_madaraSusanoo_entry.mp3",
        entryText: "네 놈과의 싸움 따윈 내게 있어선 그저 여흥에 불과해...",
        traits: [
            UnitTraits.STUN_AOE_SUB,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            legend_madara: 1,
            legend_darui: 1,
            hidden_hashirama: 1,
            unique_sasuke: 1
        },
        recipeMenu: [
            {
                target: "infinity_madara",
                shortcut: "z"
            }
        ],
    },
    epic_pain: {
        name: "페인 천도",
        grade: Grades.EPIC,
        title: "아카츠키의 리더",
        entrySound: "./sounds/epic_pain_entry.mp3",
        entryText: "지금부터 세계에 고통을... 신라천정!",
        traits: [
            UnitTraits.SLOW_POISON,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            legend_nagato: 1,
            legend_tobi: 1,
            hidden_gamakichi: 1,
            special_tobi: 1
        }
    },
    epic_zetsu: {
        name: "소용돌이 제츠",
        grade: Grades.EPIC,
        title: "토비",
        entrySound: "./sounds/epic_zetsu_entry.mp3",
        entryText: "이 다음부터는 쉽게 안 내보내 준다니까?",
        traits: [
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            unique_zetsu: 1,
            hidden_orochimaru: 1,
            legend_hiruzen: 1,
            legend_yamato: 1
        }
    },
    epic_hashirama: {
        name: "센쥬 하시라마",
        grade: Grades.EPIC,
        title: "선인모드",
        entrySound: "./sounds/epic_hashirama_entry.mp3",
        entryText: "지금이야 말로 보여주지 ! 내 불의 의지를 !!",
        traits: [
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            hidden_tobirama: 1,
            legend_yamato: 1,
            legend_tobi: 1,
            unique_zetsu: 1
        }
    },
    epic_tenten: {
        name: "텐텐",
        grade: Grades.EPIC,
        title: "파초선",
        entrySound: "./sounds/epic_tenten_entry.mp3",
        entryText: "하앙~ 닌자도구 최고! 나도 최고!!",
        traits: [
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            unique_tenten: 1,
            unique_kakuzu: 1,
            hidden_maki: 1,
            hidden_kitsuchi: 1,
            legend_choji: 1
        },
        recipeMenu: [
            {
                target: "infinity_tenten",
                shortcut: "z"
            }
        ],
    },
    epic_ino: {
        name: "야마나카 이노",
        grade: Grades.EPIC,
        title: "심전신의 술",
        entrySound: "./sounds/epic_ino_entry.mp3",
        entryText: "너무 아름다우면 질투와 선망의 표적이지~",
        traits: [
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            unique_ino: 1,
            hidden_ao: 1,
            legend_yagura: 1,
            legend_yamato: 1,
        },
        recipeMenu: [
            {
                target: "infinity_ino",
                shortcut: "z"
            }
        ],
    },
    epic_orochimaru: {
        name: "오로치마루",
        grade: Grades.EPIC,
        title: "선인모드",
        entrySound: "./sounds/epic_orochimaru_entry.mp3",
        entryText: "당신이 얼마나 강한지... 시험해보지...",
        traits: [
            UnitTraits.STUN_SINGLE,
            UnitTraits.BOSS_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            hidden_juugo: 1,
            elite_orochimaru: 1
        }
    },
    epic_minato: {
        name: "나미카제 미나토",
        grade: Grades.EPIC,
        title: "미수화",
        entrySound: "./sounds/epic_minato_entry.mp3",
        entryText: "실패는 안 해. 내게도 맡겨진 것들이 잔뜩 있으니까 !",
        traits: [
            UnitTraits.BOSS_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            legend_minato: 1,
            legend_kushina: 1,
            legend_rocklee: 1
        }
    },
    epic_hidan: {
        name: "히단",
        grade: Grades.EPIC,
        title: "사신화",
        entrySound: "./sounds/epic_hidan_entry.mp3",
        entryText: "자... 나와 함께 최고의 아픔을 맛보자꾸나...!!!",
        traits: [
            UnitTraits.BOSS_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            unique_hidan: 1,
            unique_ino: 1,
            legend_shikamaru: 1,
            legend_deidara: 1,
            ninja_scroll_1: 1
        }
    },
    epic_hinata: {
        name: "히나타",
        grade: Grades.EPIC,
        title: "유보쌍사권",
        entryVFX: ["epic_hinata_entry", "epic_hinata_fire_righthand", "epic_hinata_fire_lefthand"],
        entrySound: "./sounds/epic_hinata_entry.mp3",
        entryText: "자신이 한 말은 굽히지 않아!",
        traits: [
            UnitTraits.STUN_SINGLE,
            UnitTraits.BOSS_DAMAGE,
            UnitTraits.MAGIC_DAMAGE
        ],
        recipe: {
            hidden_hinata: 1,
            hidden_sixtails: 1,
            hidden_kurotsuchi: 1,
            hidden_gamakichi: 1,
            unique_neji: 1
        },
        recipeMenu: [
            {
                target: "infinity_hinata",
                shortcut: "z"
            }
        ],
    },

    // ------------------------------------
    // Infinity
    // ------------------------------------

    infinity_itachi: {
        name: "이타치",
        grade: Grades.INFINITY,
        title: "완성체 스사노오",
        entryVFX: ["infinity_itachi_entry"],
        entrySound: "./sounds/infinity_itachi_entry.mp3",
        entryText: "무한의 공포를 알려주마.",
        traits: [
            UnitTraits.STUN_SINGLE,
            UnitTraits.STUN_AOE_MAIN,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
            UnitTraits.ARMORSHRED_ITACHI
        ],
        recipe: {
            epic_itachi: 1,
            infinity_material_dojutsu_itachi: 1,
            etc_chakra_misu: 1
        }
    },
    infinity_shisui: {
        name: "시스이",
        grade: Grades.INFINITY,
        title: "완성체 스사노오",
        entrySound: "./sounds/infinity_shisui_entry.mp3",
        entryText: "이 손에 닿는 사람은 전부 구한다! 그걸 위해 이렇게 강해진거다!",
        traits: [
            UnitTraits.STUN_AOE_MAIN,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
            UnitTraits.ARMORSHRED_SHISUI
        ],
        recipe: {
            epic_shisui: 1,
            infinity_material_dojutsu_shisui: 1,
            etc_chakra_misu: 1,
        }
    },
    infinity_sasuke: {
        name: "사스케",
        grade: Grades.INFINITY,
        title: "음의 힘",
        entrySound: "./sounds/infinity_sasuke_entry.mp3",
        entryText: "나는 지금... 이 세계에서 가장 강하다.",
        traits: [
            UnitTraits.SLOW_BINDING,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.PHYSICAL_DAMAGE,
            UnitTraits.ARMORSHRED_SASUKE
        ],
        recipe: {
            epic_sasuke: 1,
            infinity_material_hagoromo_minus: 1,
            etc_chakra_misu: 1
        }
    },
    infinity_guy: {
        name: "마이트 가이",
        grade: Grades.INFINITY,
        title: "사문",
        entrySound: "./sounds/infinity_guy_entry.mp3",
        entryText: "지금이야말로 최고조의 순간!!",
        traits: [
            UnitTraits.SLOW_PARALYSIS,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.PHYSICAL_DAMAGE,
        ],
        recipe: {
            epic_guy: 1,
            infinity_material_guy: 1,
            etc_chakra_misu: 1
        }
    },
    infinity_obito: {
        name: "우치하 오비토",
        grade: Grades.INFINITY,
        title: "10미의 인주력",
        entrySound: "./sounds/infinity_obito_entry.mp3",
        entryText: "달밤의... 꿈의 세계로 인도해주지.",
        traits: [
            UnitTraits.SLOW_PARALYSIS,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.PHYSICAL_DAMAGE,
        ],
        recipe: {
            epic_obito: 1,
            infinity_material_tentails_obito: 1,
            etc_chakra_misu: 1
        }
    },
    infinity_kakashi: {
        name: "카카시",
        grade: Grades.INFINITY,
        title: "완성체 스사노오",
        entrySound: "./sounds/infinity_kakashi_entry.mp3",
        entryText: "오비토... 고맙다... 너에게 받은 이 힘으로 저 녀석들을, 세계를 지킨다!",
        traits: [
            UnitTraits.SLOW_DULL,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.PHYSICAL_DAMAGE,
        ],
        recipe: {
            epic_kakashi: 1,
            infinity_material_dojutsu_obito: 1,
            etc_chakra_misu: 1
        }
    },
    infinity_momoshiki: {
        name: "오오츠츠키 모모시키",
        grade: Grades.INFINITY,
        title: "킨시키의 단을 흡수",
        entrySound: "./sounds/infinity_momoshiki_entry.mp3",
        entryText: "자! 모든 차크라를 먹어치울 때가 왔다!",
        traits: [
            UnitTraits.SLOW_POISON,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.PHYSICAL_DAMAGE,
        ],
        recipe: {
            epic_momoshiki: 1,
            infinity_material_dan: 1,
            etc_chakra_misu: 1
        }
    },
    infinity_sakura: {
        name: "하루노 사쿠라",
        grade: Grades.INFINITY,
        title: "백호의 술 The Last",
        entrySound: "./sounds/infinity_sakura_entry.mp3",
        entryText: "순애보 일직선! 사랑은 승리한다!",
        traits: [
            UnitTraits.BUFF,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.PHYSICAL_DAMAGE,
        ],
        recipe: {
            epic_sakura: 1,
            infinity_material_hundredseal: 1,
            etc_chakra_misu: 1
        }
    },
    infinity_kurotsuchi: {
        name: "쿠로츠치",
        grade: Grades.INFINITY,
        title: "4대 츠치카게",
        entrySound: "./sounds/infinity_kurotsuchi_entry.mp3",
        entryText: "화려한 술법으로 빠르게 널 해치워주겠어!!!",
        traits: [
            UnitTraits.STUN_SINGLE,
            UnitTraits.SLOW_PARALYSIS,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            epic_ohnoki: 1,
            infinity_material_tsuchikage: 1,
            etc_chakra_misu: 1
        }
    },
    infinity_kashin: {
        name: "카신 거사",
        grade: Grades.INFINITY,
        title: "지라이야의 클론",
        entrySound: "./sounds/infinity_kashin_entry.mp3",
        entryText: "곧 끝을 내지... 확실하게 숨통을 끊어주마!",
        traits: [
            UnitTraits.SLOW_PARALYSIS,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            epic_jiraiya: 1,
            infinity_material_kashin: 1,
            etc_chakra_misu: 1
        }
    },
    infinity_naruto: {
        name: "나루토",
        grade: Grades.INFINITY,
        title: "양의 힘",
        entrySound: "./sounds/infinity_naruto_entry.mp3",
        entryText: "지금이라면... 모든 걸 바꿀 수 있겠어!",
        traits: [
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            epic_naruto: 1,
            infinity_material_hagoromo_plus: 1,
            etc_chakra_misu: 1
        }
    },
    infinity_gaara: {
        name: "사폭의 가아라",
        grade: Grades.INFINITY,
        title: "5대 카제카게",
        entrySound: "./sounds/infinity_gaara_entry.mp3",
        entryText: "절대 방어 앞에서는 그 어떠한 공격도 의미가 없다!!!",
        traits: [
            UnitTraits.STUN_SINGLE,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            epic_gaara: 1,
            infinity_material_shukaku: 1,
            etc_chakra_misu: 1
        }
    },
    infinity_toneri: {
        name: "오오츠츠키 토네리",
        grade: Grades.INFINITY,
        title: "전생안",
        entrySound: "./sounds/infinity_toneri_entry.mp3",
        entryText: "음흐흐.. 이 눈으로 지구를. 나루토, 네놈의 세계를 끝내주지.",
        traits: [
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            epic_toneri: 1,
            infinity_material_hanabi: 1,
            etc_chakra_misu: 1
        }
    },
    infinity_madara: {
        name: "우치하 마다라",
        grade: Grades.INFINITY,
        title: "완성체 스사노오",
        entrySound: "./sounds/infinity_madara_entry.mp3",
        entryText: "춤춰라 죽음에 이를 때까지 영원히...",
        traits: [
            UnitTraits.STUN_AOE_SUB,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            epic_madara_susanoo: 1,
            infinity_material_dojutsu_madara: 1,
            etc_chakra_misu: 1
        }
    },
    infinity_tenten: {
        name: "텐텐",
        grade: Grades.INFINITY,
        title: "The Last",
        entrySound: "./sounds/infinity_tenten_entry.mp3",
        entryText: "두근두근 타임~♥ 흐응~ 즐겁게 해달라구!",
        traits: [
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            epic_tenten: 1,
            infinity_material_treasure: 1,
            etc_chakra_misu: 1
        }
    },
    infinity_ino: {
        name: "야마나카 이노",
        grade: Grades.INFINITY,
        title: "The Last",
        entrySound: "./sounds/infinity_ino_entry.mp3",
        entryText: "화려하고 강하게! 나는 전장에 피어 보이겠어!!!",
        traits: [
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            epic_ino: 1,
            infinity_material_yamanaka: 1,
            etc_chakra_misu: 1
        }
    },
    infinity_hinata: {
        name: "휴우가 히나타",
        grade: Grades.INFINITY,
        title: "The Last",
        entryVFX: ["infinity_hinata_entry"],
        entrySound: "./sounds/infinity_hinata_entry.mp3",
        entryText: "언제라도 한 걸음이라도 앞으로!!!",
        traits: [
            UnitTraits.BOSS_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            epic_hinata: 1,
            infinity_material_hamura: 1,
            etc_chakra_misu: 1
        }
    },

    special_rocklee: {
        name: "록리",
        grade: Grades.SPECIAL,
        title: "취권",
        entrySound: "./sounds/special_rocklee_entry.mp3",
        entryText: "지금이야말로 자신의 닌자의 길을 관철해야 할 때 !",
        traits: [
            UnitTraits.STUN_AOE_MAIN,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            legend_rocklee: 1,
            legend_guy: 1,
            unique_sai: 1,
            unique_orochimaru: 1
        }
    },
    special_kakuzu: {
        name: "카쿠즈",
        grade: Grades.SPECIAL,
        title: "예토전생",
        entrySound: "./sounds/special_kakuzu_entry.mp3",
        entryText: "이 세상에서 믿을 수 있는 건 돈 뿐이지.\n조금은 돈이 될 것 같은 상대군... 후후..",
        traits: [
            UnitTraits.BOSS_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            unique_kakuzu: 1,
            unique_kakashi: 1,
            legend_kabuto: 1,
            special_tobi: 1,
            ninja_scroll_1: 5
        }
    },
    special_terumi: {
        name: "테루미메이",
        grade: Grades.SPECIAL,
        title: "노처녀 히스테리",
        entrySound: "./sounds/special_terumi_entry.mp3",
        entryText: "가르쳐주지, 살의와 공포의 틈새를..",
        traits: [
            UnitTraits.SLOW_DULL,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            epic_terumi: 1,
            special_material_mizukage: 1,
            etc_chakra_water: 1
        }
    },
    special_nagato: {
        name: "나가토",
        grade: Grades.SPECIAL,
        title: "예토전생",
        entrySound: "./sounds/special_nagato_entry.mp3",
        entryText: "너한테 만에 하나란 없다 포기해라...",
        traits: [
            UnitTraits.SLOW_POISON,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            epic_pain: 1,
            special_material_nagato: 1
        }
    },
    special_killera: {
        name: "Killer A",
        grade: Grades.SPECIAL,
        title: "뇌둔 차크라 MAX",
        entrySound: "./sounds/special_killerA_entry.mp3",
        entryText: "처음부터 얘기 나눌 생각은 없다! 너는 내가 쓰러트린다!!!",
        traits: [
            UnitTraits.STUN_SINGLE,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            epic_killera: 1,
            special_material_raikage: 1,
            etc_chakra_lightning: 1
        }
    },
    special_kinshiki: {
        name: "오오츠츠키 킨시키",
        grade: Grades.SPECIAL,
        entrySound: "./sounds/special_kinshiki_entry.mp3",
        entryText: "나의 강력한 힘에 적은 없다!!!",
        traits: [
            UnitTraits.BOSS_DAMAGE,
            UnitTraits.PHYSICAL_DAMAGE,
        ],
        recipe: {
            hidden_kitsuchi: 1,
            legend_gaara: 1,
            legend_killerbee: 1,
            etc_chakra_element: 1,
            ninja_scroll_1: 2
        }
    },
    special_neji: {
        name: "네지",
        grade: Grades.SPECIAL,
        title: "정해진 운명을 극복한 자",
        entrySound: "./sounds/special_neji_entry.mp3",
        entryText: "너는 지금 내 팔괘 영역안에 있다.",
        traits: [
            UnitTraits.STUN_SINGLE,
            UnitTraits.BOSS_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            hidden_kiba: 1,
            legend_rocklee: 1,
            legend_hiruzen: 1,
            ninja_scroll_1: 5
        }
    },
    special_hanabi: {
        name: "휴우가",
        grade: Grades.SPECIAL,
        title: "하나비",
        entrySound: "./sounds/special_hanabi_entry.mp3",
        entryText: "봐주기 없음! 전력으로 부탁합니다!!!",
        traits: [
            UnitTraits.STUN_SINGLE,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            hidden_hinata: 1,
            legend_shikamaru: 1,
            unique_neji: 1,
            special_material_hanabi: 1,
            ninja_scroll_1: 4
        }
    },
    special_gamakichi: {
        name: "가마키치",
        grade: Grades.SPECIAL,
        entrySound: "./sounds/special_gamakichi_entry.mp3",
        entryText: "그런데 나루토! 넌 항상 귀찮은 일에 말려드는구나!",
        traits: [
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            hidden_gamakichi: 1,
            legend_minato: 1,
            legend_sasuke: 1,
            unique_gamahiro: 1
        }
    },
    special_mechanaruto7610: {
        name: "메카나루토",
        grade: Grades.SPECIAL,
        title: "7610",
        entrySound: "./sounds/special_mechanaruto7610_entry.mp3",
        entryText: "하. 하. 하. 메카나루토는 최강이다아.",
        traits: [
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            hidden_sixtails: 1,
            legend_gaara: 1,
            unique_deidara: 1,
            unique_anko: 1,
            special_tobi: 1
        }
    },
    special_mechanaruto9999: {
        name: "메카나루토",
        grade: Grades.SPECIAL,
        title: "9999",
        recipeMenu: [
            {
                target: "special_mechanaruto9999_neji",
                shortcut: "z"
            }
        ],
    },
    special_mechanaruto9999_neji: {
        name: "메카나루토",
        grade: Grades.SPECIAL,
        title: "9999",
        addendum: {
            text: "네지 흡수",
            color: "#80FFFF"
        },
        recipe: {
            special_mechanaruto9999: 1,
            unique_neji: 1
        },
        recipeMenu: [
            {
                target: "special_mechanaruto9999_sixtails",
                shortcut: "z"
            }
        ],
    },
    special_mechanaruto9999_sixtails: {
        name: "메카나루토",
        grade: Grades.SPECIAL,
        title: "9999",
        addendum: {
            text: "6꼬리 흡수",
            color: "#80FFFF"
        },
        recipe: {
            special_mechanaruto9999_neji: 1,
            hidden_sixtails: 1
        },
        recipeMenu: [
            {
                target: "special_mechanaruto9999_tobi",
                shortcut: "z"
            }
        ],
    },
    special_mechanaruto9999_tobi: {
        name: "메카나루토",
        grade: Grades.SPECIAL,
        title: "9999",
        addendum: {
            text: "토비 흡수",
            color: "#FF0000"
        },
        recipe: {
            special_mechanaruto9999_sixtails: 1,
            special_tobi: 1
        },
        recipeMenu: [
            {
                target: "special_mechanaruto9999_perfect",
                shortcut: "z"
            }
        ],
    },
    special_mechanaruto9999_perfect: {
        name: "메카나루토",
        grade: Grades.SPECIAL,
        title: "9999",
        entrySound: "./sounds/special_mechanaruto9999_entry.mp3",
        entryText: "나의 하이퍼 공격은 그 누구도 막을 수 없다 !!!",
        traits: [
            UnitTraits.BOSS_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        addendum: {
            text: "완전체",
            color: "#FF0000"
        },
        recipe: {
            special_mechanaruto9999_tobi: 1,
            legend_tobi: 1
        }
    },
    special_kabuto: {
        name: "카부토",
        grade: Grades.SPECIAL_UNIQUE,
        recipe: {
            unique_anko: 1,
        },
        resourceNeed: {
            [Resources.LUMBER]: 8
        },
        recipeMenu: [
            {
                target: "elite_muu",
                shortcut: "z"
            },
            {
                target: "legend_madara",
                shortcut: "x"
            },
            {
                target: "elite_3rda",
                shortcut: "c"
            },
            {
                target: "elite_gengetsu",
                shortcut: "v"
            }
        ],
    },
    special_tobi: {
        name: "토비",
        grade: Grades.SPECIAL_UNIQUE,
        recipe: {
            unique_nagato: 1,
        },
        resourceNeed: {
            [Resources.LUMBER]: 8
        },
        recipeMenu: [
            {
                target: "legend_yagura",
                shortcut: "z"
            },
            {
                target: "legend_roshi",
                shortcut: "x"
            },
            {
                target: "legend_han",
                shortcut: "c"
            },
            {
                target: "legend_utakata",
                shortcut: "v"
            }
        ],
    },

    limit_iruka: {
        name: "이루카",
        grade: Grades.LIMIT,
        title: "닌자 아카데미의 교사",
        entrySound: "./sounds/limit_iruka_entry.mp3",
        entryText: "특별 개인 수업이다! 제대로 교육해주지!",
        traits: [
            UnitTraits.STUN_AOE_SUB,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            legend_hiruzen: 1,
            hidden_jiraiya: 1,
            unique_naruto: 1,
            ninja_scroll_1: 3
        }
    },
    limit_kushina: {
        name: "우즈마키 쿠시나",
        grade: Grades.LIMIT,
        title: "로드 투 닌자",
        entrySound: "./sounds/limit_kushina_entry.mp3",
        entryText: "붉은 선혈의 하바네로가 공포를 심어주겠어!",
        traits: [
            UnitTraits.STUN_AOE_SUB,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.PHYSICAL_DAMAGE,
        ],
        recipe: {
            legend_kushina: 1,
            legend_tobi: 1,
            hidden_sixtails: 1
        }
    },
    limit_jirobo: {
        name: "남문의 지로보",
        grade: Grades.LIMIT,
        title: "소리마을 5인방",
        entrySound: "./sounds/limit_jirobo_entry.mp3",
        entryText: "하! 알고 있냐?! 인간이 5명이나 모이면 반드시 1명은 쓰레기가 있다!!!",
        traits: [
            UnitTraits.SLOW_POISON,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            hidden_orochimaru: 1,
            legend_choji: 1,
            etc_chakra_element: 1,
            ninja_scroll_1: 4
        }
    },
    limit_kidomaru: {
        name: "동문의 키도마루",
        grade: Grades.LIMIT,
        title: "소리마을 5인방",
        entrySound: "./sounds/limit_kidomaru_entry.mp3",
        entryText: "날 즐겁게 해봐라...",
        traits: [
            UnitTraits.SLOW_POISON,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.PHYSICAL_DAMAGE,
        ],
        recipe: {
            hidden_orochimaru: 1,
            unique_neji: 1,
            hidden_sixtails: 1,
            etc_chakra_element: 1,
            ninja_scroll_1: 4
        }
    },
    limit_sakonukon: {
        name: "서문의 사콘&우콘",
        grade: Grades.LIMIT,
        title: "소리마을 5인방",
        entrySound: "./sounds/limit_sakonukon_entry.mp3",
        entryText: "흥... 덤벼라! 갈기갈기 찢어주마!",
        traits: [
            UnitTraits.SLOW_POISON,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            hidden_kiba: 1,
            hidden_sasori: 1,
            unique_fu: 1,
            etc_chakra_element: 1,
            ninja_scroll_1: 4
        }
    },
    limit_tayuya: {
        name: "북문의 타유야",
        grade: Grades.LIMIT,
        title: "소리마을 5인방",
        entrySound: "./sounds/limit_tayuya_entry.mp3",
        entryText: "날 깔보지 말라고... 개자식아!",
        traits: [
            UnitTraits.SLOW_POISON,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            legend_shikamaru: 1,
            legend_chiyo: 1,
            etc_chakra_element: 1,
            ninja_scroll_1: 4
        }
    },
    limit_sasuke: {
        name: "우치하 사스케",
        grade: Grades.LIMIT,
        title: "아카츠키",
        entrySound: "./sounds/limit_sasuke_entry.mp3",
        entryText: "이 눈도 술법도 전부 복수를 위한 힘이다.",
        traits: [
            UnitTraits.BOSS_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            hidden_kirin: 1,
            hidden_danzo: 1,
            hidden_ao: 1,
            hidden_shii: 1,
            unique_zetsu: 1
        }
    },
    limit_kimimaro: {
        name: "카구야 키미마로",
        grade: Grades.LIMIT,
        title: "소리 5인방의 리더",
        entrySound: "./sounds/limit_kimimaro_entry.mp3",
        entryText: "압도적인 힘의 차이를 알려주마...",
        traits: [
            UnitTraits.SLOW_POISON,
            UnitTraits.BOSS_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            hidden_juugo: 1,
            legend_rocklee: 1,
            etc_chakra_element: 1,
            ninja_scroll_1: 4
        }
    },
    limit_indra: {
        name: "오오츠츠키 인드라",
        grade: Grades.LIMIT,
        title: "태고의 투신",
        entrySound: "./sounds/limit_indra_entry.mp3",
        entryText: "아버지... 당신의 그 나약한 이상을 지금 끝내드리도록 하죠...",
        traits: [
            UnitTraits.SLOW_PARALYSIS,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            legend_sasuke: 1,
            legend_tobi: 1,
            legend_madara: 1
        }
    },
    limit_asura: {
        name: "오오츠츠키 아수라",
        grade: Grades.LIMIT,
        title: "인종을 계승하는 자",
        entrySound: "./sounds/limit_asura_entry.mp3",
        entryText: "느껴져.. 모두의 힘을!!!",
        traits: [
            UnitTraits.SLOW_DULL,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            hidden_hashirama: 1,
            elite_naruto: 1
        }
    },

    immortal_naruto: {
        name: "위장 스사노오",
        grade: Grades.IMMORTAL,
        title: "닌자 세계의 두 영웅",
        entrySound: "./sounds/immortal_kuramaSusanoo_entry.mp3",
        entryText: "사스케: 흥...신의 힘이라...\n나루토: 그럼 저 녀석한테 가르쳐줘야겠군... 그 신의 힘보다 강한 닌자의 힘을!\n사스케: 그래!",
        traits: [
            UnitTraits.STUN_AOE_SUB,
            UnitTraits.SLOW_DULL,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            epic_naruto: 1,
            immortal_material_naruto: 1,
            immortal_material_sasuke: 1
        },
        resourceNeed: {
            [Resources.INFINITY_WISP]: 2
        },
    },
    immortal_sasuke: {
        name: "위장 스사노오",
        grade: Grades.IMMORTAL,
        title: "닌자 세계의 두 영웅",
        entrySound: "./sounds/immortal_kuramaSusanoo_entry.mp3",
        entryText: "사스케: 흥...신의 힘이라...\n나루토: 그럼 저 녀석한테 가르쳐줘야겠군... 그 신의 힘보다 강한 닌자의 힘을!\n사스케: 그래!",
        traits: [
            UnitTraits.STUN_AOE_SUB,
            UnitTraits.SLOW_CONFUSION,
            UnitTraits.ARMORSHRED_SASUKE,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            epic_sasuke: 1,
            immortal_material_naruto: 1,
            immortal_material_sasuke: 1
        },
        resourceNeed: {
            [Resources.INFINITY_WISP]: 2
        },
    },
    immortal_madara: {
        name: "우치하 마다라",
        grade: Grades.IMMORTAL,
        title: "10미의 인주력",
        entrySound: "./sounds/immortal_madara_entry.mp3",
        entryText: "마지막으로 최강의 차크라를 가진 내가 인도하겠다!",
        traits: [
            UnitTraits.BOSS_DAMAGE,
            UnitTraits.PHYSICAL_DAMAGE,
        ],
        recipe: {
            epic_madara_rebirth: 1,
            infinity_material_tentails_madara: 1,
            infinity_material_darkzetsu: 1,
            etc_chakra_misu: 1
        }
    },
    immortal_kaguya: {
        name: "카구야",
        grade: Grades.IMMORTAL,
        title: "윤회사륜안",
        entrySound: "./sounds/immortal_kaguya_entry.mp3",
        entryText: "죽음을 각오해라... 작은 자여...",
        traits: [
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            epic_tentails: 1,
            infinity_material_darkzetsu: 2,
            etc_chakra_misu: 1
        }
    },
    immortal_momoshiki: {
        name: "모모시키",
        grade: Grades.IMMORTAL,
        title: "신목의 부활을 꾀하는 자",
        entrySound: "./sounds/immortal_momoshiki_entry.mp3",
        entryText: "그럼 이제 끝내도록 할까?... 신을 거역하려 하는 어리석은 자들이여...",
        traits: [
            UnitTraits.BOSS_DAMAGE,
            UnitTraits.PHYSICAL_DAMAGE,
        ],
        recipe: {
            special_kinshiki: 1,
            infinity_material_dan: 1,
            infinity_material_kinshiki: 1,
            unique_naruto: 1
        }
    },
    immortal_hagoromo: {
        name: "하고로모",
        grade: Grades.IMMORTAL,
        title: "안녕과 질서를 가져온 자",
        entrySound: "./sounds/immortal_hagoromo_entry.mp3",
        entryText: "나는 안녕과 질서를 이룩할 자... 그대의 자신을 보여보게나.\n넌 날 막을 수 없어!",
        traits: [
            UnitTraits.BOSS_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            legend_madara: 1,
            legend_sasuke: 1,
            hidden_hashirama: 1,
            hidden_sixtails: 1,
            misu_kurama: 1,
            infinity_material_hagoromo_plus: 1
        }
    },

    misu_shukaku: {
        name: "1미 : 수학",
        grade: Grades.MISU,
        traits: [
            UnitTraits.STUN_AOE_SUB,
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            unique_gaara: 1,
            special_tobi: 1,
            etc_chakra_misu: 1,
        }
    },
    misu_matatabi: {
        name: "2미 : 마타타비",
        grade: Grades.MISU,
        traits: [
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            legend_yugito: 1,
            etc_chakra_misu: 1,
        }
    },
    misu_isobu: {
        name: "3미 : 이소부",
        grade: Grades.MISU,
        traits: [
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            legend_yagura: 1,
            etc_chakra_misu: 1,
        }
    },
    misu_songoku: {
        name: "4미 : 손오공",
        grade: Grades.MISU,
        traits: [
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            legend_roshi: 1,
            etc_chakra_misu: 1,
        }
    },
    misu_kokuo: {
        name: "5미 : 코쿠오",
        grade: Grades.MISU,
        traits: [
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            legend_han: 1,
            etc_chakra_misu: 1,
        }
    },
    misu_saiken: {
        name: "6미 : 사이켄",
        grade: Grades.MISU,
        traits: [
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            legend_utakata: 1,
            etc_chakra_misu: 1,
        }
    },
    misu_chomei: {
        name: "7미: 쵸우메이",
        grade: Grades.MISU,
        traits: [
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            legend_fuu: 1,
            etc_chakra_misu: 1,
        }
    },
    misu_gyuki: {
        name: "8미 : 규키",
        grade: Grades.MISU,
        traits: [
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            unique_killerbee: 1,
            special_tobi: 1,
            etc_chakra_misu: 1,
        }
    },
    misu_kurama: {
        name: "9미 : 쿠라마",
        grade: Grades.MISU,
        traits: [
            UnitTraits.LINE_DAMAGE,
            UnitTraits.MAGIC_DAMAGE,
        ],
        recipe: {
            hidden_sixtails: 1,
            etc_chakra_misu: 1,
        }
    },

    // ------------------------------------
    // ETC
    // ------------------------------------
    etc_chakra_basic: {
        name: "기본 차크라",
        grade: Grades.ETC,
        recipeMenu: [
            {
                target: "etc_katsuyu_1",
                shortcut: "z"
            },
            {
                target: "etc_chakra_element",
                shortcut: "x"
            }
        ]
    },
    etc_chakra_element: {
        name: "속성 차크라",
        grade: Grades.ETC,
        recipe: {
            etc_chakra_basic: 4
        },
        recipeMenu: [
            {
                target: "etc_katsuyu_2",
                shortcut: "z"
            },
            {
                target: "etc_chakra_misu",
                shortcut: "x"
            },
            {
                target: "etc_chakra_water",
                shortcut: "c"
            },
            {
                target: "etc_chakra_lightning",
                shortcut: "v"
            }
        ]
    },
    etc_chakra_misu: {
        name: "미수 차크라",
        grade: Grades.ETC,
        recipe: {
            etc_chakra_element: 3
        },
        recipeMenu: [
            {
                target: "etc_katsuyu_3",
                shortcut: "z"
            },
            {
                target: "etc_chakra_plus",
                shortcut: "x"
            },
            {
                target: "etc_chakra_minus",
                shortcut: "c"
            }
        ]
    },
    etc_chakra_minus: {
        name: "차크라 컨트롤 - ",
        grade: Grades.ETC,
        title: "음",
        recipe: {
            etc_chakra_misu: 1
        }
    },
    etc_chakra_plus: {
        name: "차크라 컨트롤 - ",
        grade: Grades.ETC,
        title: "양",
        recipe: {
            etc_chakra_misu: 1
        }
    },
    etc_chakra_water: {
        name: "차크라 컨트롤 - ",
        grade: Grades.ETC,
        title: "수",
        recipe: {
            etc_chakra_element: 2
        }
    },
    etc_chakra_lightning: {
        name: "차크라 컨트롤 - ",
        grade: Grades.ETC,
        title: "뇌",
        recipe: {
            etc_chakra_element: 2
        }
    },
    etc_chakra_seal: {
        name: "주인 차크라",
        grade: Grades.ETC,
        nameColor: "#804040",
        recipe: {
            magic_juugo: 1,
            magic_orochimaru: 1,
            etc_chakra_element: 1
        }
    },
    etc_katsuyu_1: {
        name: "카츠유 1단계",
        grade: Grades.ETC,
        recipe: {
            etc_chakra_basic: 2
        }
    },
    etc_katsuyu_2: {
        name: "카츠유 2단계",
        grade: Grades.ETC,
        recipe: {
            etc_chakra_element: 1
        }
    },
    etc_katsuyu_3: {
        name: "카츠유 3단계",
        grade: Grades.ETC,
        recipe: {
            etc_chakra_misu: 1
        }
    },
    ninja_scroll_1: {
        name: "최하급",
        grade: Grades.NINJA,
        title: "두루마리",
        recipeMenu: [
            {
                target: "limit_jirobo",
                shortcut: "z"
            },
            {
                target: "limit_sakonukon",
                shortcut: "x"
            },
            {
                target: "limit_kidomaru",
                shortcut: "c"
            },
            {
                target: "limit_tayuya",
                shortcut: "v"
            }
        ],
    },
    ninja_scroll_2: {
        name: "하급",
        grade: Grades.NINJA,
        title: "두루마리",
        nameColor: GradeColors[Grades.RARE].grade
    },
    ninja_scroll_3: {
        name: "중급",
        grade: Grades.NINJA,
        title: "두루마리",
        nameColor: GradeColors[Grades.UNIQUE].grade
    },
    ninja_scroll_4: {
        name: "상급",
        grade: Grades.NINJA,
        title: "두루마리",
        nameColor: GradeColors[Grades.HIDDEN].grade
    },
    ninja_scroll_5: {
        name: "최상급",
        grade: Grades.NINJA,
        title: "두루마리",
        nameColor: GradeColors[Grades.LEGEND].grade
    },

    special_material_mizukage: {
        name: "미즈카게의 모자",
        grade: Grades.SPECIAL_MAT,
        recipeMenu: [
            {
                target: "special_terumi",
                shortcut: "z"
            }
        ],
    },
    special_material_hanabi: {
        name: "하나비의 수리검",
        grade: Grades.SPECIAL_MAT,
        recipeMenu: [
            {
                target: "special_hanabi",
                shortcut: "z"
            }
        ],
    },
    special_material_nagato: {
        name: "나가토의 관",
        grade: Grades.SPECIAL_MAT,
        recipeMenu: [
            {
                target: "special_nagato",
                shortcut: "z"
            }
        ],
    },
    special_material_raikage: {
        name: "라이카게의 모자",
        grade: Grades.SPECIAL_MAT,
        recipeMenu: [
            {
                target: "special_killera",
                shortcut: "z"
            }
        ],
    },

    infinity_material_hagoromo_plus: {
        name: "하고로모 양의 차크라",
        grade: Grades.INFINITY_MAT
    },
    infinity_material_guy: {
        name: "마이트 가이의 각오",
        grade: Grades.INFINITY_MAT
    },
    infinity_material_hagoromo_minus: {
        name: "하고로모 음의 차크라",
        grade: Grades.INFINITY_MAT
    },
    infinity_material_dojutsu_shisui: {
        name: "시스이의 동력",
        grade: Grades.INFINITY_MAT
    },
    infinity_material_darkzetsu: {
        name: "검은 제츠",
        grade: Grades.INFINITY_MAT
    },
    infinity_material_tentails_madara: {
        name: "10미 [마다라]",
        grade: Grades.INFINITY_MAT
    },
    infinity_material_tentails_obito: {
        name: "10미 [마다라]",
        grade: Grades.INFINITY_MAT
    },
    infinity_material_dojutsu_itachi: {
        name: "이타치의 동력",
        grade: Grades.INFINITY_MAT
    },
    infinity_material_dojutsu_obito: {
        name: "오비토의 동력",
        grade: Grades.INFINITY_MAT
    },
    infinity_material_hanabi: {
        name: "휴우가 하나비",
        grade: Grades.INFINITY_MAT
    },
    infinity_material_shukaku: {
        name: "수학의 유대",
        grade: Grades.INFINITY_MAT
    },
    infinity_material_dojutsu_madara: {
        name: "마다라의 동력",
        grade: Grades.INFINITY_MAT
    },
    infinity_material_dan: {
        name: "차크라 열매 단",
        grade: Grades.INFINITY_MAT
    },
    infinity_material_hundredseal: {
        name: "백호의 술 차크라",
        grade: Grades.INFINITY_MAT
    },
    infinity_material_kinshiki: {
        name: "오오츠츠키 킨시키",
        grade: Grades.INFINITY_MAT
    },
    infinity_material_hamura: {
        name: "하무라의 차크라",
        grade: Grades.INFINITY_MAT
    },
    infinity_material_treasure: {
        name: "육도선인의 보구",
        grade: Grades.INFINITY_MAT
    },
    infinity_material_yamanaka: {
        name: "일족의 상징 - 보라색 싸리나무",
        grade: Grades.INFINITY_MAT
    },
    infinity_material_tsuchikage: {
        name: "츠치카게의 모자",
        grade: Grades.INFINITY_MAT
    },
    infinity_material_kashin: {
        name: "카신 거사의 가면",
        grade: Grades.INFINITY_MAT
    },
    immortal_material_naruto: {
        name: "우즈마키 나루토 - 7대 호카게",
        grade: Grades.IMMORTAL_MAT
    },
    immortal_material_sasuke: {
        name: "우치하 사스케 - 방랑 닌자",
        grade: Grades.IMMORTAL_MAT
    }
};


// ========================================
// UnitsByGrade
// 등급별 유닛 ID 목록 자동 생성
// ========================================

export const UnitsByGrade = {};

for (const [unitId, unit] of Object.entries(Units)) {

    if (!UnitsByGrade[unit.grade]) {
        UnitsByGrade[unit.grade] = [];
    }

    UnitsByGrade[unit.grade].push(unitId);
}

export const ActionMenus = {
    podkun: [
        {
            action: "exchange",
            targetId: "normal",
            amount: 1,
            shortcut: "q",
            icon: "podkun_exchange_normal_1",
            label: "노말 교환",
            tooltipTitle: [
                {
                    type: "text",
                    text: "노말 교환",
                    color: "white"
                }
            ],
            tooltipDescription: [
                [
                    {
                        type: "text",
                        text: "파쿤을 무작위 노말 유닛으로 교환합니다.",
                        color: "white"
                    }
                ]
            ]
        },
        {
            action: "exchange",
            targetId: "magic",
            amount: 1,
            shortcut: "w",
            icon: "podkun_exchange_magic_1",
            label: "매직 교환",
            tooltipTitle: [
                {
                    type: "text",
                    text: "매직 교환",
                    color: "white"
                }
            ],
            tooltipDescription: [
                [
                    {
                        type: "text",
                        text: "파쿤을 무작위 매직 유닛으로 교환합니다.",
                        color: "white"
                    }
                ]
            ]
        },
        {
            action: "exchange",
            targetId: "normal",
            amount: 12,
            shortcut: "e",
            icon: "podkun_exchange_normal_12",
            label: "노말 교환 x12",
            tooltipTitle: [
                {
                    type: "text",
                    text: "노말 교환(x12)",
                    color: "white"
                }
            ],
            tooltipDescription: [
                [
                    {
                        type: "text",
                        text: "파쿤 12마리를 무작위 노말 유닛으로 교환합니다.",
                        color: "white"
                    }
                ]
            ]
        },
        {
            action: "exchange",
            targetId: "magic",
            amount: 12,
            shortcut: "r",
            icon: "podkun_exchange_magic_12",
            label: "매직 교환 x12",
            tooltipTitle: [
                {
                    type: "text",
                    text: "매직 교환(x12)",
                    color: "white"
                }
            ],
            tooltipDescription: [
                [
                    {
                        type: "text",
                        text: "파쿤 12마리를 무작위 매직 유닛으로 교환합니다.",
                        color: "white"
                    }
                ]
            ]
        },
        {
            action: "exchange",
            targetId: "normalMagic",
            mode: "half",
            shortcut: "c",
            icon: "podkun_exchange_normalMagic_half",
            label: "노말/매직 반반 교환",
            tooltipTitle: [
                {
                    type: "text",
                    text: "노말/매직 반반 교환",
                    color: "white"
                }
            ],
            tooltipDescription: [
                [
                    {
                        type: "text",
                        text: "전체 파쿤을 노말과 매직 유닛 반반으로 교환합니다.",
                        color: "white"
                    }
                ]
            ]
        },
        {
            action: "exchange",
            targetId: "basic_chakra",
            shortcut: "z",
            icon: "podkun_exchange_chakra",
            label: "기본 차크라",
            tooltipTitle: [
                {
                    type: "text",
                    text: "기본 차크라 교환",
                    color: "white"
                }
            ],
            tooltipDescription: [
                [
                    {
                        type: "text",
                        text: "파쿤을 기본 차크라로 교환합니다.",
                        color: "white"
                    }
                ]
            ]
        },
        {
            action: "exchange",
            targetId: "lumber",
            shortcut: "x",
            icon: "podkun_exchange_lumber",
            label: "목재 교환",
            tooltipTitle: [
                {
                    type: "text",
                    text: "목재 교환",
                    color: "white"
                }
            ],
            tooltipDescription: [
                [
                    {
                        type: "text",
                        text: "파쿤을 목재로 교환합니다.",
                        color: "white"
                    }
                ]
            ]
        }
    ],

    ninja: [
        {
            action: "gacha",
            targetId: "normalMagic",
            shortcut: "q",
            icon: "ninja_gacha_normalMagic",
            label: "하급 유닛 도박",
            tooltipTitle: [
                {
                    type: "text",
                    text: "하급 유닛 도박",
                    color: "#C18484"
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_lumber_border",
                },
                {
                    type: "text",
                    text: "1",
                    color: "yellow"
                }
            ],
            tooltipDescription: [
                [
                    {
                        type: "text",
                        text: "노말 ~ 매직 유닛이 80% 확률로 랜덤 등장합니다.",
                        color: "yellow"
                    }
                ],
                [
                    {
                        type: "text",
                        text: "★ 하급도박 실패시, ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "0.25% ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "확률로 ",
                        color: "#80FFFF"
                    }
                ],
                [
                    {
                        type: "text",
                        text: "[???] ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "우즈마키 ",
                        color: "yellow"
                    },
                    {
                        type: "text",
                        text: "히마와리 ",
                        color: "#0279F0"
                    },
                    {
                        type: "text",
                        text: "등장 !!",
                        color: "#80FFFF"
                    }
                ]
            ]
        },
        {
            action: "gacha",
            targetId: "rare",
            shortcut: "w",
            icon: "ninja_gacha_rare",
            label: "중급 유닛 도박",
            tooltipTitle: [
                {
                    type: "text",
                    text: "중급 유닛 도박",
                    color: "#C0C0C0"
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_lumber_border",
                },
                {
                    type: "text",
                    text: "2",
                    color: "yellow"
                }
            ],
            tooltipDescription: [
                [
                    {
                        type: "text",
                        text: "레어 등급의 유닛이 70% 확률로 랜덤 등장합니다.",
                        color: "yellow"
                    }
                ],
                [
                    {
                        type: "text",
                        text: "☆ 중급도박 실패시, ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "77% ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "확률로 ",
                        color: "#80FFFF"
                    }
                ],
                [
                    {
                        type: "text",
                        text: "[닌자] ",
                        color: GradeColors[Grades.NINJA].grade
                    },
                    {
                        type: "text",
                        text: "최하급 ",
                        color: GradeColors[Grades.NINJA].name
                    },
                    {
                        type: "text",
                        text: "두루마리 ",
                        color: GradeColors[Grades.NINJA].title
                    },
                    {
                        type: "text",
                        text: "획득 !!",
                        color: "#80FFFF"
                    }
                ],
                [
                    {
                        type: "text",
                        text: "★ 중급도박 실패시, 1% 확률로",
                        color: "#0279F0"
                    }
                ],
                [
                    {
                        type: "text",
                        text: "[???] ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "미츠키 ",
                        color: "yellow"
                    },
                    {
                        type: "text",
                        text: "등장 !!",
                        color: "#0279F0"
                    }

                ]
            ]
        },
        {
            action: "gacha",
            targetId: "unique",
            shortcut: "e",
            icon: "ninja_gacha_unique",
            label: "고급 유닛 도박",
            tooltipTitle: [
                {
                    type: "text",
                    text: "고급 유닛 도박",
                    color: "#00FF80"
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_lumber_border",
                },
                {
                    type: "text",
                    text: "4",
                    color: "yellow"
                }
            ],
            tooltipDescription: [
                [
                    {
                        type: "text",
                        text: "유니크 등급의 유닛이 75% 확률로 랜덤 등장합니다.",
                        color: "yellow"
                    }
                ],
                [
                    {
                        type: "text",
                        text: "(성공시 일정 확률로 스페셜 등급 유닛이 나옵니다.)",
                        color: "#0279F0"
                    }
                ],
                [
                    {
                        type: "text",
                        text: "★ 고급도박 실패시, ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "2.5% ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "확률로",
                        color: "#80FFFF"
                    }
                ],
                [
                    {
                        type: "text",
                        text: "[???] ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "우즈마키 ",
                        color: "yellow"
                    },
                    {
                        type: "text",
                        text: "보루토 ",
                        color: "#0279F0"
                    },
                    {
                        type: "text",
                        text: "등장 !!",
                        color: "#80FFFF"
                    }
                ]
            ]
        },
        {
            action: "gacha",
            targetId: "chakra",
            shortcut: "r",
            icon: "ninja_gacha_chakra",
            label: "차크라 도박",
            tooltipTitle: [
                {
                    type: "text",
                    text: "차크라 도박",
                    color: "#008000"
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_gold_border",
                },
                {
                    type: "text",
                    text: "100 ",
                    color: "yellow"
                },
                {
                    type: "icon",
                    icon: "ui_lumber_border",
                },
                {
                    type: "text",
                    text: "3",
                    color: "yellow"
                }
            ],
            tooltipDescription: [
                [
                    {
                        type: "text",
                        text: "당신의 차크라 운은?",
                        color: "#FFFF80"
                    }
                ],
                [
                    {
                        type: "text",
                        text: "90%의 확률로 속성 차크라가 나옵니다.",
                        color: "yellow"
                    }
                ],
                [
                    {
                        type: "text",
                        text: "★ 차크라 도박 성공시 ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "각 1% ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "확률로",
                        color: "#80FFFF"
                    }
                ],
                [
                    {
                        type: "text",
                        text: "특수 차크라 ",
                        color: "#80FF80"
                    },
                    {
                        type: "text",
                        text: "등장 !!!",
                        color: "#80FFFF"
                    }
                ],
                [
                    {
                        type: "text",
                        text: "☆ 차크라 도박 실패시, 7%의 확률로",
                        color: "#80FFFF"
                    }
                ],
                [
                    {
                        type: "text",
                        text: "[???] ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "사라다 ",
                        color: "yellow"
                    },
                    {
                        type: "text",
                        text: "등장 !!",
                        color: "#0279F0"
                    }
                ]
            ]
        },
        {
            action: "exchange",
            targetId: "podkun1",
            shortcut: "u",
            shortcutEnabled: false,
            icon: "ninja_exchange_podkun",
            label: "닌자 긴급 귀환(1)",
            tooltipTitle: [
                {
                    type: "text",
                    text: "닌자 긴급 귀환 !!!(1)",
                    color: "red"
                }
            ],
            tooltipDescription: [
                [
                    {
                        type: "text",
                        text: "플레이어의 모든 노말 & 매직 유닛을 파쿤으로 전환시킵니다.",
                        color: "yellow"
                    }
                ],
                [
                    {
                        type: "text",
                        text: "전환 후 복구가 불가능합니다. 신중히 결정하세요!!!",
                        color: "red"
                    }
                ],
                [
                    {
                        type: "text",
                        text: "※ 게임 플레이 중 1회 사용 가능",
                        color: "#80FFFF"
                    }
                ]
            ]
        },
        {
            action: "exchange",
            targetId: "podkun2",
            shortcut: "f",
            shortcutEnabled: false,
            icon: "ninja_exchange_podkun",
            label: "닌자 긴급 귀환(2)",
            tooltipTitle: [
                {
                    type: "text",
                    text: "닌자 긴급 귀환 !!!(2)",
                    color: "red"
                }
            ],
            tooltipDescription: [
                [
                    {
                        type: "text",
                        text: "플레이어의 모든 노말 & 매직 유닛을 파쿤으로 전환시킵니다.",
                        color: "yellow"
                    }
                ],
                [
                    {
                        type: "text",
                        text: "전환 후 복구가 불가능합니다. 신중히 결정하세요!!!",
                        color: "red"
                    }
                ],
                [
                    {
                        type: "text",
                        text: "※ 게임 플레이 중 1회 사용 가능",
                        color: "#80FFFF"
                    }
                ]
            ]
        },
        {
            action: "exchange",
            targetId: "scroll",
            shortcut: "x",
            shortcutEnabled: false,
            icon: "ninja_exchange_scroll",
            label: "두루마리 변환",
            tooltipTitle: [
                {
                    type: "text",
                    text: "두루마리 변환",
                    color: "yellow"
                },
                {
                    type: "text",
                    text: " - 체내 차크라 1 필요",
                    color: "#00FF80"
                }
            ],
            tooltipCost: [
                {
                    type: "text",
                    text: "요구사항: STAGE 5",
                    color: "yellow"
                },
                {
                    type: "icon",
                    icon: "ui_chakra_point",
                },
                {
                    type: "text",
                    text: "1",
                    color: "yellow"
                }
            ],
            tooltipDescription: [
                [
                    {
                        type: "text",
                        text: "무작위 ",
                        color: "#FF8080"
                    },
                    {
                        type: "text",
                        text: "두루마리로 변환합니다.",
                        color: "yellow"
                    },
                    {
                        type: "text",
                        text: "(1회용)",
                        color: "#FFFF80"
                    }
                ],
                [
                    {
                        type: "text",
                        text: "각 두루마리별 획득 확률:",
                        color: "white"
                    }
                ],
                [
                    {
                        type: "text",
                        text: "[닌자] ",
                        color: "#FFFF80"
                    },
                    {
                        type: "text",
                        text: "최하급 ",
                        color: "#80FF80"
                    },
                    {
                        type: "text",
                        text: "두루마리",
                        color: "yellow"
                    },
                    {
                        type: "text",
                        text: " : ",
                        color: "white"
                    },
                    {
                        type: "text",
                        text: "40%",
                        color: "#FFFF80"
                    }
                ],
                [
                    {
                        type: "text",
                        text: "[닌자] ",
                        color: "#FFFF80"
                    },
                    {
                        type: "text",
                        text: "하급 ",
                        color: "#8000FF"
                    },
                    {
                        type: "text",
                        text: "두루마리",
                        color: "yellow"
                    },
                    {
                        type: "text",
                        text: " : ",
                        color: "white"
                    },
                    {
                        type: "text",
                        text: "30%",
                        color: "#FFFF80"
                    }
                ],
                [
                    {
                        type: "text",
                        text: "[닌자] ",
                        color: "#FFFF80"
                    },
                    {
                        type: "text",
                        text: "중급 ",
                        color: "#FF00FF"
                    },
                    {
                        type: "text",
                        text: "두루마리",
                        color: "yellow"
                    },
                    {
                        type: "text",
                        text: " : ",
                        color: "white"
                    },
                    {
                        type: "text",
                        text: "25%",
                        color: "#FFFF80"
                    }
                ],
                [
                    {
                        type: "text",
                        text: "[닌자] ",
                        color: "#FFFF80"
                    },
                    {
                        type: "text",
                        text: "상급 ",
                        color: "#00FFFF"
                    },
                    {
                        type: "text",
                        text: "두루마리",
                        color: "yellow"
                    },
                    {
                        type: "text",
                        text: " : ",
                        color: "white"
                    },
                    {
                        type: "text",
                        text: "3%",
                        color: "#FFFF80"
                    }
                ],
                [
                    {
                        type: "text",
                        text: "[닌자] ",
                        color: "#FFFF80"
                    },
                    {
                        type: "text",
                        text: "최상급 ",
                        color: "#FF0000"
                    },
                    {
                        type: "text",
                        text: "두루마리",
                        color: "yellow"
                    },
                    {
                        type: "text",
                        text: " : ",
                        color: "white"
                    },
                    {
                        type: "text",
                        text: "2%",
                        color: "#FFFF80"
                    }
                ],
            ]
        }
    ],
    hokageHouse: [
        {
            action: "mission",
            targetId: "rankD",
            shortcut: "q",
            icon: "hokageHouse_mission_rankD",
            label: "호카게 집무실_D 랭크 - 카쿠즈",
            tooltipTitle: [
                {
                    type: "text",
                    text: "D 랭크 ",
                    color: "#C0C0C0"
                },
                {
                    type: "text",
                    text: "- ",
                    color: "yellow"
                },
                {
                    type: "text",
                    text: "카쿠즈",
                    color: "#C0C0C0"
                }
            ],
            tooltipDescription: [
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "닌자승 치리쿠의 시신을 가져간 카쿠즈를 추격하라!",
                        color: "yellow"
                    },

                ],
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "보상 : ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "골드 50원",
                        color: "#C0C0C0"
                    },
                ],
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "필요조건 : ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "유니크 1개 이상",
                        color: "#0279F0"
                    },
                ],
            ]
        },
        {
            action: "mission",
            targetId: "rankC",
            shortcut: "w",
            icon: "hokageHouse_mission_rankC",
            label: "호카게 집무실_C 랭크 - 토비",
            tooltipTitle: [
                {
                    type: "text",
                    text: "C 랭크 ",
                    color: "#FF8040"
                },
                {
                    type: "text",
                    text: "- ",
                    color: "yellow"
                },
                {
                    type: "text",
                    text: "토비",
                    color: "#FF8040"
                }
            ],
            tooltipDescription: [
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "4차 인계대전을 선포한 토비를 포획하라!!!",
                        color: "yellow"
                    },

                ],
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "보상 : ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "나무 1개",
                        color: "#C0C0C0"
                    },
                ],
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "필요조건 : ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "유니크 2개 이상",
                        color: "#0279F0"
                    },
                ],
            ]
        },
        {
            action: "mission",
            targetId: "rankB",
            shortcut: "e",
            icon: "hokageHouse_mission_rankB",
            label: "호카게 집무실_B 랭크 - 호시가키 키사메",
            tooltipTitle: [
                {
                    type: "text",
                    text: "B 랭크 ",
                    color: "#6F6FB7"
                },
                {
                    type: "text",
                    text: "- ",
                    color: "yellow"
                },
                {
                    type: "text",
                    text: "호시가키 키사메",
                    color: "#6F6FB7"
                }
            ],
            tooltipDescription: [
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "거북섬의 위치가 적힌 두루마리를 키사메에게서 탈환하라!!!",
                        color: "yellow"
                    },

                ],
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "보상 : ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "나무 2개",
                        color: "#C0C0C0"
                    },
                ],
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "필요조건 : ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "유니크 2개 이상(단일 스턴 포함) 또는 히든 1개 이상",
                        color: "#0279F0"
                    },
                ],
            ]
        },
        {
            action: "mission",
            targetId: "rankA",
            shortcut: "r",
            icon: "hokageHouse_mission_rankA",
            label: "호카게 집무실_A 랭크 - 카부토 선인모드",
            tooltipTitle: [
                {
                    type: "text",
                    text: "A 랭크 ",
                    color: "#C0C0C0"
                },
                {
                    type: "text",
                    text: "- ",
                    color: "yellow"
                },
                {
                    type: "text",
                    text: "카부토 선인모드",
                    color: "#C0C0C0"
                }
            ],
            tooltipDescription: [
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "예토전생을 해제하기 위해 카부토에게서 예토전생의 해제 인을 알아내라!",
                        color: "yellow"
                    },

                ],
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "보상 : ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "나무 4개",
                        color: "#C0C0C0"
                    },
                ],
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "필요조건 : ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "히든 1개 이상",
                        color: "#0279F0"
                    },
                ],
            ]
        },
        {
            action: "mission",
            targetId: "rankS1",
            shortcut: "u",
            shortcutEnabled: false,
            icon: "hokageHouse_mission_rankS1",
            label: "호카게 집무실_S 랭크 - 우치하 마다라 예토전생",
            tooltipTitle: [
                {
                    type: "text",
                    text: "S 랭크 ",
                    color: "#0279F0"
                },
                {
                    type: "text",
                    text: "- ",
                    color: "yellow"
                },
                {
                    type: "text",
                    text: "우치하 마다라",
                    color: "#0279F0"
                },
                {
                    type: "text",
                    text: "예토전생",
                    color: "#FF8040"
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_lumber_border",
                },
                {
                    type: "text",
                    text: "7",
                    color: "yellow"
                }
            ],
            tooltipDescription: [
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "전쟁 도중 마다라가 예토전생 되고 말았다!",
                        color: "yellow"
                    },

                ],
                [
                    {
                        type: "text",
                        text: "5대 미즈카게 테루미 메이를 선봉으로 오오노키와 가아라의 회복이 끝날때까지 마다라를 막아라!",
                        color: "yellow"
                    },

                ],
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "보상 : ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "미즈카게 모자",
                        color: "#C0C0C0"
                    },
                ],
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "필요조건 : ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "단일스턴 + 보스딜러 2개 이상",
                        color: "#0279F0"
                    },
                ],
            ]
        },
        {
            action: "mission",
            targetId: "rankS2",
            shortcut: "f",
            shortcutEnabled: false,
            icon: "hokageHouse_mission_rankS2",
            label: "호카게 집무실_S 랭크 - 오오츠츠키 토네리 전생안",
            tooltipTitle: [
                {
                    type: "text",
                    text: "S 랭크 ",
                    color: "#0279F0"
                },
                {
                    type: "text",
                    text: "- ",
                    color: "yellow"
                },
                {
                    type: "text",
                    text: "오오츠츠키 토네리",
                    color: "#0279F0"
                },
                {
                    type: "text",
                    text: "전생안",
                    color: "#FF8040"
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_lumber_border",
                },
                {
                    type: "text",
                    text: "7",
                    color: "yellow"
                }
            ],
            tooltipDescription: [
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "달에서 오오츠츠키 토네리가 나뭇잎 마을에 쳐들어와 하나비를 납치해 백안을 적출하였다. 토네리를 제압하여 하나비의 백안을 회수하라!",
                        color: "yellow"
                    },

                ],
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "보상 : ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "하나비의 수리검",
                        color: "#C0C0C0"
                    },
                ],
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "필요조건 : ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "단일스턴 + 보스딜러 2개 이상",
                        color: "#0279F0"
                    },
                ],
            ]
        },
        {
            action: "mission",
            targetId: "rankS3",
            shortcut: "d",
            shortcutEnabled: false,
            icon: "hokageHouse_mission_rankS3",
            label: "호카게 집무실_S 랭크 - 야쿠시 카부토 전장의 지배자",
            tooltipTitle: [
                {
                    type: "text",
                    text: "S 랭크 ",
                    color: "#0279F0"
                },
                {
                    type: "text",
                    text: "- ",
                    color: "yellow"
                },
                {
                    type: "text",
                    text: "야쿠시 카부토",
                    color: "#0279F0"
                },
                {
                    type: "text",
                    text: "전장의 지배자",
                    color: "#FF8040"
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_lumber_border",
                },
                {
                    type: "text",
                    text: "10",
                    color: "yellow"
                }
            ],
            tooltipDescription: [
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "야쿠시 카부토가 나가토를 예토전생의 힘으로 조종하기 시작했다!",
                        color: "yellow"
                    },

                ],
                [
                    {
                        type: "text",
                        text: "우치하 이타치와 함께 카부토의 조종으로부터 나가토를 해방시켜라!",
                        color: "yellow"
                    },
                ],
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "보상 : ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "나가토의 관",
                        color: "#C0C0C0"
                    },
                ],
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "필요조건 : ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "단일스턴 + 보스딜러 2개 이상",
                        color: "#0279F0"
                    },
                ],
            ]
        },
        {
            action: "mission",
            targetId: "rankS4",
            shortcut: "g",
            shortcutEnabled: false,
            icon: "hokageHouse_mission_rankS4",
            label: "호카게 집무실_S 랭크 - 우치하 사스케 스사노오",
            tooltipTitle: [
                {
                    type: "text",
                    text: "S 랭크 ",
                    color: "#0279F0"
                },
                {
                    type: "text",
                    text: "- ",
                    color: "yellow"
                },
                {
                    type: "text",
                    text: "우치하 사스케",
                    color: "#0279F0"
                },
                {
                    type: "text",
                    text: "스사노오",
                    color: "#FF8040"
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_lumber_border",
                },
                {
                    type: "text",
                    text: "7",
                    color: "yellow"
                }
            ],
            tooltipDescription: [
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "우치하 사스케가 단조를 처치하기 위해 카게 회담장에 난입했다!",
                        color: "yellow"
                    },

                ],
                [
                    {
                        type: "text",
                        text: "탈주닌자인 우치하 사스케를 처치해라!",
                        color: "yellow"
                    },
                ],
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "보상 : ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "라이카게의 모자",
                        color: "#C0C0C0"
                    },
                ],
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "필요조건 : ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "단일스턴 + 보스딜러 2개 이상",
                        color: "#0279F0"
                    },
                ],
            ]
        },
    ],
    kageSummit: [
        {
            action: "mission",
            targetId: "rankX1",
            shortcut: "q",
            shortcutEnabled: false,
            icon: "kageSummit_mission_rankX1",
            label: "5카게 회담_X1 랭크 - 우치하 오비토 윤회안",
            tooltipTitle: [
                {
                    type: "text",
                    text: "우치하 오비토",
                    color: "#8080FF"
                },
                {
                    type: "text",
                    text: "윤회안",
                    color: "#FF8080"
                }
            ],
            tooltipDescription: [
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "토비의 정체는 우치하 오비토였다. 오비토가 실행하려는 무한 츠쿠요미를 저지하라!",
                        color: "yellow"
                    },

                ],
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "보상 : ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "[스페셜]카부토 또는 토비",
                        color: "#C0C0C0"
                    },
                ],
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "필요조건 : ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "단일스턴 + 보스딜러 3개 이상",
                        color: "#0279F0"
                    },
                ],
            ]
        },
        {
            action: "mission",
            targetId: "rankX2",
            shortcut: "w",
            shortcutEnabled: false,
            icon: "kageSummit_mission_rankX2",
            label: "5카게 회담_X2 랭크 - 시무라 단조 이자나기",
            tooltipTitle: [
                {
                    type: "text",
                    text: "시무라 단조",
                    color: "#8080FF"
                },
                {
                    type: "text",
                    text: "이자나기",
                    color: "#FF8080"
                }
            ],
            tooltipDescription: [
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "5카게 회담에서 도망친 단조의 앞에 토비와 사스케가 나타난다!",
                        color: "yellow"
                    },

                ],
                [ 
                    {
                        type: "text",
                        text: "우치하 일족의 과거를 확인 후 단조를 처치하라!",
                        color: "yellow"
                    },

                ],
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "보상 : ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "체내 차크라 활성화 포인트 1",
                        color: "#C0C0C0"
                    },
                ],
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "필요조건 : ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "단일스턴 + 보스딜러 3개 이상",
                        color: "#0279F0"
                    },
                ],
            ]
        },
        {
            action: "mission",
            targetId: "rankX3",
            shortcut: "e",
            shortcutEnabled: false,
            icon: "kageSummit_mission_rankX3",
            label: "5카게 회담_X3 랭크 - 호시가키 키사메 사마하다 융합",
            tooltipTitle: [
                {
                    type: "text",
                    text: "호시가키 키사메",
                    color: "#8080FF"
                },
                {
                    type: "text",
                    text: "사메하다 융합",
                    color: "#FF8080"
                }
            ],
            tooltipDescription: [
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "아카츠키 호시가키 키사메가 킬러비를 생포하기 위해 공격해왔다!",
                        color: "yellow"
                    },

                ],
                [
                    {
                        type: "text",
                        text: "키사메를 처치하라!",
                        color: "yellow"
                    },

                ],
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "보상 : ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "[닌자]최하급 두루마리 3개",
                        color: "#C0C0C0"
                    },
                ],
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "필요조건 : ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "단일스턴 + 보스딜러 3개 이상",
                        color: "#0279F0"
                    },
                ],
            ]
        },
        {
            action: "mission",
            targetId: "rankX4",
            shortcut: "u",
            shortcutEnabled: false,
            icon: "kageSummit_mission_rankX4",
            label: "5카게 회담_X4 랭크 - 오오츠츠키 모모시키",
            tooltipTitle: [
                {
                    type: "text",
                    text: "오오츠츠키",
                    color: "#8080FF"
                },
                {
                    type: "text",
                    text: "모모시키",
                    color: "#FF8080"
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_lumber_border",
                },
                {
                    type: "text",
                    text: "10",
                    color: "yellow"
                }
            ],
            tooltipDescription: [
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "중급닌자 시험 도중 오오츠츠키 모모시키가 구미를 찾기 위해 나뭇잎 마을을 침공했다!",
                        color: "yellow"
                    },

                ],
                [
                    {
                        type: "text",
                        text: "전 닌자와 협동하여 모모시키를 막아라!",
                        color: "yellow"
                    },

                ],
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "보상 : ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "우즈마키 나루토 - 7대 호카게",
                        color: "#C0C0C0"
                    },
                ],
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "필요조건 : ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "단일스턴 + 보스딜러 3개 이상",
                        color: "#0279F0"
                    },
                ],
            ]
        },
        {
            action: "mission",
            targetId: "rankX5",
            shortcut: "f",
            shortcutEnabled: false,
            icon: "kageSummit_mission_rankX5",
            label: "5카게 회담_X5 랭크 - 오오츠츠키 킨시키",
            tooltipTitle: [
                {
                    type: "text",
                    text: "오오츠츠키",
                    color: "#8080FF"
                },
                {
                    type: "text",
                    text: "킨시키",
                    color: "#FF8080"
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_lumber_border",
                },
                {
                    type: "text",
                    text: "10",
                    color: "yellow"
                }
            ],
            tooltipDescription: [
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "카구야의 아공간중 한곳인 얼음 지역을 조사하던 도중, 오오츠츠키 킨시키와 대치했다!",
                        color: "yellow"
                    },

                ],
                [
                    {
                        type: "text",
                        text: "킨시키에게 승리하여 나루토에게 정보를 전달하라!",
                        color: "yellow"
                    },

                ],
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "보상 : ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "우치하 사스케 - 또 한명의 호카게",
                        color: "#C0C0C0"
                    },
                ],
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "필요조건 : ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "단일스턴 + 보스딜러 3개 이상",
                        color: "#0279F0"
                    },
                ],
            ]
        },
        {
            action: "mission",
            targetId: "rankX6",
            shortcut: "d",
            shortcutEnabled: false,
            icon: "kageSummit_mission_rankX6",
            label: "5카게 회담_X6 랭크 - 우치하 마다라 10미의 인주력",
            tooltipTitle: [
                {
                    type: "text",
                    text: "우치하 마다라",
                    color: "#8080FF"
                },
                {
                    type: "text",
                    text: "10미의 인주력",
                    color: "#FF8080"
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_lumber_border",
                },
                {
                    type: "text",
                    text: "10",
                    color: "yellow"
                }
            ],
            tooltipDescription: [
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "우치하 마다라가 결국 무한 츠쿠요미를 발동시키고 말았다! 육도선인에게 받은 양과 음의 힘을 이용하여 마다라를 봉인하라!",
                        color: "yellow"
                    },

                ],
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "보상 : ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "검은 제츠",
                        color: "#C0C0C0"
                    },
                ],
                [
                    {
                        type: "text",
                        text: "◆ ",
                        color: "#80FFFF"
                    },
                    {
                        type: "text",
                        text: "필요조건 : ",
                        color: "red"
                    },
                    {
                        type: "text",
                        text: "단일스턴 + 보스딜러 3개 이상",
                        color: "#0279F0"
                    },
                ],
            ]
        },
    ],
    infinity_material_1: [
        {
            action: "buyInfinityMaterial",
            targetId: "infinity_material_hagoromo_plus",
            shortcut: "q",
            shortcutEnabled: false,
            icon: "infinity_material_hagoromo_plus",
            label: "인피니티 재료_하고로모 양의 차크라",
            tooltipTitle: [
                {
                    type: "text",
                    text: "[인피니티 재료]",
                    color: GradeColors[Grades.INFINITY_MAT].grade
                },
                {
                    type: "text",
                    text: "하고로모 양의 차크라",
                    color: GradeColors[Grades.INFINITY_MAT].name
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_gold_border",
                },
                {
                    type: "text",
                    text: "300",
                    color: "yellow"
                },
                {
                    type: "icon",
                    icon: "ui_infinitywisp",
                },
                {
                    type: "text",
                    text: "1",
                }
            ]
        },
        {
            action: "buyInfinityMaterial",
            targetId: "infinity_material_guy",
            shortcut: "w",
            shortcutEnabled: false,
            icon: "infinity_material_guy",
            label: "인피니티 재료_마이트 가이의 각오",
            tooltipTitle: [
                {
                    type: "text",
                    text: "[인피니티 재료]",
                    color: GradeColors[Grades.INFINITY_MAT].grade
                },
                {
                    type: "text",
                    text: "마이트 가이의 각오",
                    color: GradeColors[Grades.INFINITY_MAT].name
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_gold_border",
                },
                {
                    type: "text",
                    text: "300",
                    color: "yellow"
                },
                {
                    type: "icon",
                    icon: "ui_infinitywisp",
                },
                {
                    type: "text",
                    text: "1",
                }
            ]
        },
        {
            action: "buyInfinityMaterial",
            targetId: "infinity_material_hagoromo_minus",
            shortcut: "e",
            shortcutEnabled: false,
            icon: "infinity_material_hagoromo_minus",
            label: "인피니티 재료_하고로모 음의 차크라",
            tooltipTitle: [
                {
                    type: "text",
                    text: "[인피니티 재료]",
                    color: GradeColors[Grades.INFINITY_MAT].grade
                },
                {
                    type: "text",
                    text: "하고로모 음의 차크라",
                    color: GradeColors[Grades.INFINITY_MAT].name
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_gold_border",
                },
                {
                    type: "text",
                    text: "300",
                    color: "yellow"
                },
                {
                    type: "icon",
                    icon: "ui_infinitywisp",
                },
                {
                    type: "text",
                    text: "1",
                }
            ]
        },
        {
            action: "buyInfinityMaterial",
            targetId: "infinity_material_dojutsu_shisui",
            shortcut: "r",
            shortcutEnabled: false,
            icon: "infinity_material_dojutsu_shisui",
            label: "인피니티 재료_시스이의 동력",
            tooltipTitle: [
                {
                    type: "text",
                    text: "[인피니티 재료]",
                    color: GradeColors[Grades.INFINITY_MAT].grade
                },
                {
                    type: "text",
                    text: "시스이의 동력",
                    color: GradeColors[Grades.INFINITY_MAT].name
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_gold_border",
                },
                {
                    type: "text",
                    text: "300",
                    color: "yellow"
                },
                {
                    type: "icon",
                    icon: "ui_infinitywisp",
                },
                {
                    type: "text",
                    text: "1",
                }
            ]
        },
        {
            action: "buyInfinityMaterial",
            targetId: "infinity_material_darkzetsu",
            shortcut: "u",
            shortcutEnabled: false,
            icon: "infinity_material_darkzetsu",
            label: "인피니티 재료_검은 제츠",
            tooltipTitle: [
                {
                    type: "text",
                    text: "[인피니티 재료]",
                    color: GradeColors[Grades.INFINITY_MAT].grade
                },
                {
                    type: "text",
                    text: "검은 제츠",
                    color: GradeColors[Grades.INFINITY_MAT].name
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_gold_border",
                },
                {
                    type: "text",
                    text: "300",
                    color: "yellow"
                },
                {
                    type: "icon",
                    icon: "ui_infinitywisp",
                },
                {
                    type: "text",
                    text: "1",
                }
            ]
        },
        {
            action: "buyInfinityMaterial",
            targetId: "infinity_material_tentails_madara",
            shortcut: "f",
            shortcutEnabled: false,
            icon: "infinity_material_tentails_madara",
            label: "인피니티 재료_10미 [마다라]",
            tooltipTitle: [
                {
                    type: "text",
                    text: "[인피니티 재료]",
                    color: GradeColors[Grades.INFINITY_MAT].grade
                },
                {
                    type: "text",
                    text: "10미 [마다라]",
                    color: GradeColors[Grades.INFINITY_MAT].name
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_gold_border",
                },
                {
                    type: "text",
                    text: "300",
                    color: "yellow"
                },
                {
                    type: "icon",
                    icon: "ui_infinitywisp",
                },
                {
                    type: "text",
                    text: "1",
                }
            ]
        },
        {
            action: "buyInfinityMaterial",
            targetId: "infinity_material_tentails_obito",
            shortcut: "d",
            shortcutEnabled: false,
            icon: "infinity_material_tentails_obito",
            label: "인피니티 재료_10미 [오비토]",
            tooltipTitle: [
                {
                    type: "text",
                    text: "[인피니티 재료]",
                    color: GradeColors[Grades.INFINITY_MAT].grade
                },
                {
                    type: "text",
                    text: "10미 [오비토]",
                    color: GradeColors[Grades.INFINITY_MAT].name
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_gold_border",
                },
                {
                    type: "text",
                    text: "300",
                    color: "yellow"
                },
                {
                    type: "icon",
                    icon: "ui_infinitywisp",
                },
                {
                    type: "text",
                    text: "1",
                }
            ]
        },
        {
            action: "buyInfinityMaterial",
            targetId: "infinity_material_dojutsu_itachi",
            shortcut: "g",
            shortcutEnabled: false,
            icon: "infinity_material_dojutsu_itachi",
            label: "인피니티 재료_이타치의 동력",
            tooltipTitle: [
                {
                    type: "text",
                    text: "[인피니티 재료]",
                    color: GradeColors[Grades.INFINITY_MAT].grade
                },
                {
                    type: "text",
                    text: "이타치의 동력",
                    color: GradeColors[Grades.INFINITY_MAT].name
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_gold_border",
                },
                {
                    type: "text",
                    text: "300",
                    color: "yellow"
                },
                {
                    type: "icon",
                    icon: "ui_infinitywisp",
                },
                {
                    type: "text",
                    text: "1",
                }
            ]
        },
        {
            action: "buyInfinityMaterial",
            targetId: "infinity_material_dojutsu_obito",
            shortcut: "z",
            shortcutEnabled: false,
            icon: "infinity_material_dojutsu_obito",
            label: "인피니티 재료_오비토의 동력",
            tooltipTitle: [
                {
                    type: "text",
                    text: "[인피니티 재료]",
                    color: GradeColors[Grades.INFINITY_MAT].grade
                },
                {
                    type: "text",
                    text: "오비토의 동력",
                    color: GradeColors[Grades.INFINITY_MAT].name
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_gold_border",
                },
                {
                    type: "text",
                    text: "300",
                    color: "yellow"
                },
                {
                    type: "icon",
                    icon: "ui_infinitywisp",
                },
                {
                    type: "text",
                    text: "1",
                }
            ]
        },
        {
            action: "buyInfinityMaterial",
            targetId: "infinity_material_hanabi",
            shortcut: "x",
            shortcutEnabled: false,
            icon: "infinity_material_hanabi",
            label: "인피니티 재료_휴우가 하나비",
            tooltipTitle: [
                {
                    type: "text",
                    text: "[인피니티 재료]",
                    color: GradeColors[Grades.INFINITY_MAT].grade
                },
                {
                    type: "text",
                    text: "휴우가 하나비",
                    color: GradeColors[Grades.INFINITY_MAT].name
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_gold_border",
                },
                {
                    type: "text",
                    text: "300",
                    color: "yellow"
                },
                {
                    type: "icon",
                    icon: "ui_infinitywisp",
                },
                {
                    type: "text",
                    text: "1",
                }
            ]
        },
        {
            action: "buyInfinityMaterial",
            targetId: "infinity_material_shukaku",
            shortcut: "c",
            shortcutEnabled: false,
            icon: "infinity_material_shukaku",
            label: "인피니티 재료_수학의 유대",
            tooltipTitle: [
                {
                    type: "text",
                    text: "[인피니티 재료]",
                    color: GradeColors[Grades.INFINITY_MAT].grade
                },
                {
                    type: "text",
                    text: "수학의 유대",
                    color: GradeColors[Grades.INFINITY_MAT].name
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_gold_border",
                },
                {
                    type: "text",
                    text: "300",
                    color: "yellow"
                },
                {
                    type: "icon",
                    icon: "ui_infinitywisp",
                },
                {
                    type: "text",
                    text: "1",
                }
            ]
        }
    ],
    infinity_material_2: [
        {
            action: "buyInfinityMaterial",
            targetId: "infinity_material_dojutsu_madara",
            shortcut: "q",
            shortcutEnabled: false,
            icon: "infinity_material_dojutsu_madara",
            label: "인피니티 재료_마다라의 동력",
            tooltipTitle: [
                {
                    type: "text",
                    text: "[인피니티 재료]",
                    color: GradeColors[Grades.INFINITY_MAT].grade
                },
                {
                    type: "text",
                    text: "마다라의 동력",
                    color: GradeColors[Grades.INFINITY_MAT].name
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_gold_border",
                },
                {
                    type: "text",
                    text: "300",
                    color: "yellow"
                },
                {
                    type: "icon",
                    icon: "ui_infinitywisp",
                },
                {
                    type: "text",
                    text: "1",
                }
            ]
        },
        {
            action: "buyInfinityMaterial",
            targetId: "infinity_material_dan",
            shortcut: "w",
            shortcutEnabled: false,
            icon: "infinity_material_dan",
            label: "인피니티 재료_차크라 열매 단",
            tooltipTitle: [
                {
                    type: "text",
                    text: "[인피니티 재료]",
                    color: GradeColors[Grades.INFINITY_MAT].grade
                },
                {
                    type: "text",
                    text: "차크라 열매 단",
                    color: GradeColors[Grades.INFINITY_MAT].name
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_gold_border",
                },
                {
                    type: "text",
                    text: "300",
                    color: "yellow"
                },
                {
                    type: "icon",
                    icon: "ui_infinitywisp",
                },
                {
                    type: "text",
                    text: "1",
                }
            ]
        },
        {
            action: "buyInfinityMaterial",
            targetId: "infinity_material_hundredseal",
            shortcut: "e",
            shortcutEnabled: false,
            icon: "infinity_material_hundredseal",
            label: "인피니티 재료_백호의 술 차크라",
            tooltipTitle: [
                {
                    type: "text",
                    text: "[인피니티 재료]",
                    color: GradeColors[Grades.INFINITY_MAT].grade
                },
                {
                    type: "text",
                    text: "백호의 술 차크라",
                    color: GradeColors[Grades.INFINITY_MAT].name
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_gold_border",
                },
                {
                    type: "text",
                    text: "300",
                    color: "yellow"
                },
                {
                    type: "icon",
                    icon: "ui_infinitywisp",
                },
                {
                    type: "text",
                    text: "1",
                }
            ]
        },
        {
            action: "buyInfinityMaterial",
            targetId: "infinity_material_kinshiki",
            shortcut: "r",
            shortcutEnabled: false,
            icon: "infinity_material_kinshiki",
            label: "인피니티 재료_오오츠츠키 킨시키",
            tooltipTitle: [
                {
                    type: "text",
                    text: "[인피니티 재료]",
                    color: GradeColors[Grades.INFINITY_MAT].grade
                },
                {
                    type: "text",
                    text: "오오츠츠키 킨시키",
                    color: GradeColors[Grades.INFINITY_MAT].name
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_gold_border",
                },
                {
                    type: "text",
                    text: "300",
                    color: "yellow"
                },
                {
                    type: "icon",
                    icon: "ui_infinitywisp",
                },
                {
                    type: "text",
                    text: "1",
                }
            ]
        },
        {
            action: "buyInfinityMaterial",
            targetId: "infinity_material_hamura",
            shortcut: "u",
            shortcutEnabled: false,
            icon: "infinity_material_hamura",
            label: "인피니티 재료_하무라의 차크라",
            tooltipTitle: [
                {
                    type: "text",
                    text: "[인피니티 재료]",
                    color: GradeColors[Grades.INFINITY_MAT].grade
                },
                {
                    type: "text",
                    text: "하무라의 차크라",
                    color: GradeColors[Grades.INFINITY_MAT].name
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_gold_border",
                },
                {
                    type: "text",
                    text: "300",
                    color: "yellow"
                },
                {
                    type: "icon",
                    icon: "ui_infinitywisp",
                },
                {
                    type: "text",
                    text: "1",
                }
            ]
        },
        {
            action: "buyInfinityMaterial",
            targetId: "infinity_material_treasure",
            shortcut: "f",
            shortcutEnabled: false,
            icon: "infinity_material_treasure",
            label: "인피니티 재료_육도 선인의 보구",
            tooltipTitle: [
                {
                    type: "text",
                    text: "[인피니티 재료]",
                    color: GradeColors[Grades.INFINITY_MAT].grade
                },
                {
                    type: "text",
                    text: "육도 선인의 보구",
                    color: GradeColors[Grades.INFINITY_MAT].name
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_gold_border",
                },
                {
                    type: "text",
                    text: "300",
                    color: "yellow"
                },
                {
                    type: "icon",
                    icon: "ui_infinitywisp",
                },
                {
                    type: "text",
                    text: "1",
                }
            ]
        },
        {
            action: "buyInfinityMaterial",
            targetId: "infinity_material_yamanaka",
            shortcut: "d",
            shortcutEnabled: false,
            icon: "infinity_material_yamanaka",
            label: "인피니티 재료_일족의 상징 - 보라색 싸리나무",
            tooltipTitle: [
                {
                    type: "text",
                    text: "[인피니티 재료]",
                    color: GradeColors[Grades.INFINITY_MAT].grade
                },
                {
                    type: "text",
                    text: "일족의 상징 - 보라색 싸리나무",
                    color: GradeColors[Grades.INFINITY_MAT].name
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_gold_border",
                },
                {
                    type: "text",
                    text: "300",
                    color: "yellow"
                },
                {
                    type: "icon",
                    icon: "ui_infinitywisp",
                },
                {
                    type: "text",
                    text: "1",
                }
            ]
        },
        {
            action: "buyInfinityMaterial",
            targetId: "infinity_material_tsuchikage",
            shortcut: "g",
            shortcutEnabled: false,
            icon: "infinity_material_tsuchikage",
            label: "인피니티 재료_츠치카게의 모자",
            tooltipTitle: [
                {
                    type: "text",
                    text: "[인피니티 재료]",
                    color: GradeColors[Grades.INFINITY_MAT].grade
                },
                {
                    type: "text",
                    text: "츠치카게의 모자",
                    color: GradeColors[Grades.INFINITY_MAT].name
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_gold_border",
                },
                {
                    type: "text",
                    text: "300",
                    color: "yellow"
                },
                {
                    type: "icon",
                    icon: "ui_infinitywisp",
                },
                {
                    type: "text",
                    text: "1",
                }
            ]
        },
        {
            action: "buyInfinityMaterial",
            targetId: "infinity_material_kashin",
            shortcut: "z",
            shortcutEnabled: false,
            icon: "infinity_material_kashin",
            label: "인피니티 재료_카신 거사의 가면",
            tooltipTitle: [
                {
                    type: "text",
                    text: "[인피니티 재료]",
                    color: GradeColors[Grades.INFINITY_MAT].grade
                },
                {
                    type: "text",
                    text: "카신 거사의 가면",
                    color: GradeColors[Grades.INFINITY_MAT].name
                }
            ],
            tooltipCost: [
                {
                    type: "icon",
                    icon: "ui_gold_border",
                },
                {
                    type: "text",
                    text: "300",
                    color: "yellow"
                },
                {
                    type: "icon",
                    icon: "ui_infinitywisp",
                },
                {
                    type: "text",
                    text: "1",
                }
            ]
        }
    ]
};

export const CommandMenus = {
    gacha: {
        icon: "commandMenu_gacha",
        label: "뽑기",
        tooltipTitle: {
            ninja_scroll_2: [
                {
                    type: "text",
                    text: "★랜덤",
                    color: "#FF0000"
                },
                {
                    type: "text",
                    text: "레어",
                    color: "#FFFF00"
                },
                {
                    type: "text",
                    text: "뽑기★",
                    color: "#00FFFF"
                },
            ],
            ninja_scroll_3: [
                {
                    type: "text",
                    text: "★랜덤",
                    color: "#FF0000"
                },
                {
                    type: "text",
                    text: "유니크",
                    color: "#FFFF00"
                },
                {
                    type: "text",
                    text: "뽑기★",
                    color: "#00FFFF"
                },
            ],
            ninja_scroll_4: [
                {
                    type: "text",
                    text: "★랜덤",
                    color: "#FF0000"
                },
                {
                    type: "text",
                    text: "히든",
                    color: "#FFFF00"
                },
                {
                    type: "text",
                    text: "뽑기★",
                    color: "#00FFFF"
                },
            ],
            ninja_scroll_5: [
                {
                    type: "text",
                    text: "★랜덤",
                    color: "#FF0000"
                },
                {
                    type: "text",
                    text: "전설",
                    color: "#FFFF00"
                },
                {
                    type: "text",
                    text: "뽑기★",
                    color: "#00FFFF"
                },
            ],
        },
        tooltipDescription: {
            ninja_scroll_2: [
                [
                    { text: "사용하면 무작위 ", color: "#FFFF00" },
                    { text: "[레어]", color: GradeColors[Grades.RARE].grade },
                    { text: "를 얻습니다!", color: "#FFFF00" },
                ],
            ],
            ninja_scroll_3: [
                [
                    { text: "사용하면 무작위 ", color: "#FFFF00" },
                    { text: "[유니크]", color: GradeColors[Grades.UNIQUE].grade },
                    { text: "를 얻습니다!", color: "#FFFF00" },
                ],
                [
                    { text: "※ 스페셜 유닛은 등장하지 않습니다.", color: "#FF0000" },
                ],
            ],
            ninja_scroll_4: [
                [
                    { text: "사용하면 무작위 ", color: "#FFFF00" },
                    { text: "[히든]", color: GradeColors[Grades.HIDDEN].grade },
                    { text: "을 얻습니다!", color: "#FFFF00" },
                ],
            ],
            ninja_scroll_5: [
                [
                    { text: "사용하면 무작위 ", color: "#FFFF00" },
                    { text: "[전설]", color: GradeColors[Grades.LEGEND].grade },
                    { text: "을 얻습니다!", color: "#FFFF00" },
                ],
            ]
        },
    },
    sell: {
        icon: "commandMenu_sell",
        label: "판매",
        tooltipTitle: {
            normalMagic: [
                {
                    type: "text",
                    text: "유닛 판매 노말/매직",
                    color: "white"
                },
            ],
            unique: [
                {
                    type: "text",
                    text: "유닛 판매 유니크",
                    color: "white"
                },
            ],
            ninja_scroll_1: [
                {
                    type: "text",
                    text: "유닛 판매 두루마리",
                    color: "white"
                },
            ],
            ninja_scroll_2: [
                {
                    type: "text",
                    text: "★랜덤레어뽑기★",
                    color: "#80FFFF"
                },
            ],
        },
        tooltipDescription: {
            normalMagic: [
                [
                    { text: "유닛을 판매합니다.", color: "#FFFF00" }
                ],
                [
                    { text: "70% 확률로 성공!", color: "#FF0000" }
                ],
                [
                    { text: "성공시 파쿤 1개 획득", color: "#FF0000" }
                ],
                [
                    { text: "성공시 10%의 확률로 나무 1 획득", color: "#FF0000" }
                ]
            ],
            unique: [
                [
                    { text: "유닛을 판매합니다.", color: "#FFFF00" }
                ],
                [
                    { text: "65% 확률로 성공!", color: "#FF0000" }
                ],
                [
                    { text: "성공시 파쿤 3개 획득", color: "#FF0000" }
                ],
                [
                    { text: "성공시 10%의 확률로 나무 4 획득", color: "#FF0000" }
                ],
                [
                    { text: "실패시 10%의 확률로 ", color: "#FF0000" },
                    { text: "[스페셜] ", color: "#FFFF00" },
                    { text: "카부토 ", color: "#FF80FF" },
                    { text: "획득", color: "#FF0000" },
                ]
            ],
            ninja_scroll_1: [
                [
                    { text: "유닛을 판매합니다.", color: "#FFFF00" }
                ],
                [
                    { text: "65% 확률로 성공!", color: "#FF0000" }
                ],
                [
                    { text: "성공시 파쿤 1개 획득", color: "#FF0000" }
                ],
                [
                    { text: "성공시 10%의 확률로 나무 1 획득", color: "#FF0000" }
                ]
            ],
            ninja_scroll_2: [
                [
                    { text: "사용하면 무작위 ", color: "#FFFF00" },
                    { text: "[레어]", color: "#8000FF" },
                    { text: "를 얻습니다!", color: "#FFFF00" },
                ],
            ]
        }
    },

    uncraft: {
        icon: "commandMenu_uncraft",
        label: "해체",
        tooltipTitle: [
            {
                type: "text",
                text: "유닛 해체",
                color: "white"
            },
        ],
        tooltipDescription: [
            [
                { text: "유닛을 해체합니다.", color: "#FFFF00" }
            ],
            [
                { text: "55% 확률로 성공!", color: "#FF0000" }
            ],
            [
                { text: "성공시 해당 매직 조합재료 노말 1개 획득", color: "#FF0000" }
            ],
            [
                { text: "성공시 10%의 확률로 나무 1 획득", color: "#FF0000" }
            ]
        ]
    }
};

// ========================================
// GameData Validation
// ========================================

export function validateGameData() {
    const errors = [];

    // ------------------------------------
    // Grades / Units 검증
    // ------------------------------------

    const validGrades = new Set(Object.values(Grades));
    const unitIds = new Set(Object.keys(Units));

    for (const [unitId, unit] of Object.entries(Units)) {

        // 유닛 객체 구조 검증
        if (!unit || typeof unit !== "object" || Array.isArray(unit)) {
            errors.push(
                `[Units] Invalid unit object: ${unitId}`
            );
            continue;
        }

        // Grade 검증
        if (!unit.grade || !validGrades.has(unit.grade)) {
            errors.push(
                `[Units] Invalid grade: ${unitId} -> ${unit.grade}`
            );
        }

        // Name 검증
        if (typeof unit.name !== "string" || !unit.name.trim()) {
            errors.push(
                `[Units] Missing or invalid name: ${unitId}`
            );
        }

        // ------------------------------------
        // Recipe 검증
        // ------------------------------------

        const recipe = unit.recipe;

        if (recipe !== undefined) {

            // Recipe 구조 검증
            if (!recipe || typeof recipe !== "object" || Array.isArray(recipe)) {
                errors.push(
                    `[Recipe] Invalid recipe object: ${unitId}`
                );
            } else {
                for (const [materialId, amount] of Object.entries(recipe)) {

                    // 재료 유닛 존재 여부
                    if (!unitIds.has(materialId)) {
                        errors.push(
                            `[Recipe] Unknown material: ${unitId} -> ${materialId}`
                        );
                    }

                    // 재료 수량 검증
                    if (!Number.isInteger(amount) || amount <= 0) {
                        errors.push(
                            `[Recipe] Invalid material amount: ${unitId} -> ${materialId} (${amount})`
                        );
                    }
                }
            }
        }

        // ------------------------------------
        // RecipeMenu 검증
        // ------------------------------------

        const recipeMenu = unit.recipeMenu;

        if (recipeMenu !== undefined) {

            // RecipeMenu 배열 구조 검증
            if (!Array.isArray(recipeMenu)) {
                errors.push(
                    `[RecipeMenu] Invalid recipeMenu array: ${unitId}`
                );
            } else {
                const shortcuts = new Set();

                for (const item of recipeMenu) {

                    // 메뉴 항목 구조 검증
                    if (!item || typeof item !== "object" || Array.isArray(item)) {
                        errors.push(
                            `[RecipeMenu] Invalid menu item: ${unitId}`
                        );
                        continue;
                    }

                    const targetId = item.target;
                    const shortcut = item.shortcut;

                    // ------------------------------------
                    // Target 검증
                    // ------------------------------------

                    if (typeof targetId !== "string" || !targetId) {
                        errors.push(
                            `[RecipeMenu] Invalid target: ${unitId} -> ${targetId}`
                        );
                    } else {
                        const targetUnit = Units[targetId];

                        if (!unitIds.has(targetId)) {
                            errors.push(
                                `[RecipeMenu] Unknown target unit: ${unitId} -> ${targetId}`
                            );
                        } else if (!targetUnit.recipe) {
                            errors.push(
                                `[RecipeMenu] Missing recipe: ${unitId} -> ${targetId}`
                            );
                        } else if (!Object.hasOwn(targetUnit.recipe, unitId)) {
                            errors.push(
                                `[RecipeMenu] Target recipe does not contain source unit: ${unitId} -> ${targetId}`
                            );
                        }
                    }

                    // ------------------------------------
                    // Shortcut 검증
                    // ------------------------------------

                    if (typeof shortcut !== "string" || !shortcut.trim()) {
                        errors.push(
                            `[RecipeMenu] Invalid shortcut: ${unitId} -> ${targetId}`
                        );
                        continue;
                    }

                    const normalizedShortcut = shortcut.trim().toLowerCase();

                    if (shortcuts.has(normalizedShortcut)) {
                        errors.push(
                            `[RecipeMenu] Duplicate shortcut: ${unitId} -> ${shortcut}`
                        );
                    }

                    shortcuts.add(normalizedShortcut);
                }
            }
        }
    }

    // ------------------------------------
    // 결과 출력
    // ------------------------------------

    if (errors.length > 0) {
        throw new Error(
            `[GameData] Validation failed:\n${errors.join("\n")}`
        );
    }

    console.log("[GameData] Validation successful.");
}

validateGameData();
