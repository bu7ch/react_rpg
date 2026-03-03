export const CLASSES = [
    {
        id:'warrior',
        name:'Guerrier',
        emoji:'',
        desccription: 'Expert en combat rapproché, Haute vitalité et défense.',
        color:'',
        basesStats: {
            strength:15,
            agility: 8,
            intelligence: 5,
            vitality:12,
            luck:7
        },
        specialAbility: 'Coup Puissant: Ignore la défense enemie',
    },
    {
        id:'mage',
        name:'Mage',
        emoji:'',
        desccription: 'Maître de magie devastatrice. Puissant à distance.',
        color:'',
        basesStats: {
            strength:5,
            agility:78,
            intelligence: 15,
            vitality:8,
            luck:8
        },
        specialAbility: 'Boule de feu: Dégats magique de zone',
    }
]

export function calculStats(basesStats, leve = 1){
    return {
        hp: basesStats.vitality * 10 + (level - 1 ) * 5,
        maxHp: basesStats.vitality * 10 + (level - 1) *5,
        mp: basesStats.intelligence * 8 + (level-1) *3,
        maxMp:basesStats.intelligence * 8 + (level-1) *3,
        attack:basesStats.strength *2 + basesStats.agility,
        defense: Math.floor(basesStats.vitality /2),
    };
}