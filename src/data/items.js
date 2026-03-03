export const ITEMS = {
    // CONSOMMABLES
    potion_small: {
      id: 'potion_small',
      name: 'Potion de soin mineure',
      emoji: '🧪',
      type: 'consumable',
      rarity: 'common',
      description: 'Restaure 25 points de vie',
      effect: { hp: 25 },
      stackable: true,
      maxStack: 99,
      price: 15,
    },
    potion_medium: {
      id: 'potion_medium',
      name: 'Potion de soin',
      emoji: '🧪',
      type: 'consumable',
      rarity: 'uncommon',
      description: 'Restaure 50 points de vie',
      effect: { hp: 50 },
      stackable: true,
      maxStack: 99,
      price: 40,
    },
    elixir_mana: {
      id: 'elixir_mana',
      name: 'Élixir de mana',
      emoji: '💙',
      type: 'consumable',
      rarity: 'uncommon',
      description: 'Restaure 30 points de mana',
      effect: { mp: 30 },
      stackable: true,
      maxStack: 99,
      price: 35,
    },
  
    // ARMES
    sword_rusty: {
      id: 'sword_rusty',
      name: 'Épée rouillée',
      emoji: '🗡️',
      type: 'weapon',
      rarity: 'common',
      slot: 'hand',
      description: 'Mieux que les poings nus... à peine.',
      stats: { attack: 3 },
      price: 20,
    },
    sword_iron: {
      id: 'sword_iron',
      name: 'Épée en fer',
      emoji: '⚔️',
      type: 'weapon',
      rarity: 'uncommon',
      slot: 'hand',
      description: 'Une lame solide et fiable.',
      stats: { attack: 8, strength: 2 },
      price: 120,
    },
    staff_apprentice: {
      id: 'staff_apprentice',
      name: 'Bâton d\'apprenti',
      emoji: '🔮',
      type: 'weapon',
      rarity: 'common',
      slot: 'hand',
      description: 'Pour les débutants en magie.',
      stats: { attack: 2, intelligence: 3 },
      price: 25,
    },
    dagger_shadow: {
      id: 'dagger_shadow',
      name: 'Dague des ombres',
      emoji: '🗡️',
      type: 'weapon',
      rarity: 'rare',
      slot: 'hand',
      description: 'Vive comme l\'éclair, mortelle comme la nuit.',
      stats: { attack: 6, agility: 4, critChance: 5 },
      price: 200,
    },
    sword_legendary: {
      id: 'sword_legendary',
      name: 'Lame du Héros',
      emoji: '🗡️',
      type: 'weapon',
      rarity: 'legendary',
      slot: 'hand',
      description: 'Forgée dans les flammes de l\'ancien monde.',
      stats: { attack: 25, strength: 10, vitality: 5 },
      price: 5000,
    },
  
    // ARMURES
    armor_cloth: {
      id: 'armor_cloth',
      name: 'Vêtements en tissu',
      emoji: '👕',
      type: 'armor',
      slot: 'body',
      rarity: 'common',
      description: 'Offre une protection minimale.',
      stats: { defense: 1 },
      price: 10,
    },
    armor_leather: {
      id: 'armor_leather',
      name: 'Armure de cuir',
      emoji: '🦺',
      type: 'armor',
      slot: 'body',
      rarity: 'uncommon',
      description: 'Souple mais résistante.',
      stats: { defense: 5, agility: 2 },
      price: 80,
    },
    armor_chain: {
      id: 'armor_chain',
      name: 'Cotte de mailles',
      emoji: '⛓️',
      type: 'armor',
      slot: 'body',
      rarity: 'rare',
      description: 'Protection robuste sans sacrifier la mobilité.',
      stats: { defense: 12, vitality: 3 },
      price: 350,
    },
    armor_plate: {
      id: 'armor_plate',
      name: 'Armure de plaques',
      emoji: '🛡️',
      type: 'armor',
      slot: 'body',
      rarity: 'epic',
      description: 'Une forteresse de métal.',
      stats: { defense: 20, vitality: 10, agility: -3 },
      price: 800,
    },
  
    // ACCESSOIRES
    ring_power: {
      id: 'ring_power',
      name: 'Anneau de puissance',
      emoji: '💍',
      type: 'accessory',
      slot: 'ring',
      rarity: 'rare',
      description: 'Augmente la force de son porteur.',
      stats: { strength: 5 },
      price: 300,
    },
    amulet_wisdom: {
      id: 'amulet_wisdom',
      name: 'Amulette de sagesse',
      emoji: '📿',
      type: 'accessory',
      slot: 'neck',
      rarity: 'rare',
      description: 'Clairvoyance et intelligence accrue.',
      stats: { intelligence: 5, mp: 20 },
      price: 320,
    },
  };
  
  // Helper pour obtenir un item par ID
  export function getItem(id) {
    return ITEMS[id] || null;
  }
  
  // Helper pour créer une instance d'item (avec ID unique)
  export function createItemInstance(itemId, quantity = 1) {
    const item = getItem(itemId);
    if (!item) return null;
    
    return {
      instanceId: `${itemId}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      itemId: item.id,
      quantity: Math.min(quantity, item.maxStack || 1),
      equipped: false,
    };
  }