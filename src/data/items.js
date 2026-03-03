export const ITEMS = {
    //CONSOMMABLES
    potion_small:{
        id:'potion_small',
        name:'Potion de soin mineure',
        emoji:'',
        type:'consumable',
        rarity:'common',
        description:'Restaure 25 points  de vie',
        effect:{hp:25},
        stackable: true,
        maxStack:99,
        price:15,
    },
    potion_medium:{
        id:'potion_medium',
        name:'Potion de soin mineure',
        emoji:'',
        type:'consumable',
        rarity:'common',
        description:'Restaure 50 points  de vie',
        effect:{hp:50},
        stackable: true,
        maxStack:99,
        price:40,
    },
    elexir_mana:{
        id:'elexir_mana',
        name:'Eleexir de mana',
        emoji:'',
        type:'consumable',
        rarity:'common',
        description:'Restaure 30 points  de mana',
        effect:{mp:50},
        stackable: true,
        maxStack:99,
        price:35,
    },
    // ARMES
    sword_rusty: {
        id:'sword_rusty',
        name:'Epée rouillée',
        emoji:'',
        type:'weapon',
        rarity:'common',
        description:'Mieux que les points nus... à peine',
        stats:{attack:3},
        price:20,
    },
    sword_iron: {
        id:'sword_iron',
        name:'Epée en fer',
        emoji:'',
        type:'weapon',
        rarity:'common',
        description:'Lame solide et fiable',
        stats:{attack:8, strenght: 2},
        price:120,
    },

}
export function getItem(id) {
    return ITEMS[id] || null;
}

