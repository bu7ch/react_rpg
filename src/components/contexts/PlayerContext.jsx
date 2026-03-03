import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { CLASSES, calculateStats } from '../../data/classes';
import { getItem, createItemInstance } from '../../data/items';

const PlayerContext = createContext(null);

export function PlayerProvider({ children }) {
  const [player, setPlayer] = useState(null);

  // Créer un nouveau joueur
  const createPlayer = useCallback((name, classId) => {
    const classData = CLASSES.find(c => c.id === classId);
    if (!classData || !classData.baseStats) {
      console.error('Classe inconnue ou baseStats manquant pour', classId);
      return null;
    }

    const baseStats = calculateStats(classData.baseStats);
    
    const newPlayer = {
      id: Date.now().toString(),
      name,
      class: classId,
      className: classData.name,
      emoji: classData.emoji,
      level: 1,
      xp: 0,
      xpToNext: 100,
      gold: 100,
      baseStats: classData.baseStats,
      stats: {
        ...baseStats,
        currentHp: baseStats.hp,
        currentMp: baseStats.mp,
      },
      equipment: {
        hand: null,
        body: null,
        ring: null,
        neck: null,
      },
      inventory: [
        createItemInstance('potion_small', 3),
        createItemInstance('sword_rusty'),
        createItemInstance('armor_cloth'),
      ],
      maxInventorySlots: 20,
    };
    
    setPlayer(newPlayer);
    return newPlayer;
  }, []);

  // Calculer les stats totales (base + équipement)
  const totalStats = useMemo(() => {
    if (!player) return null;
    
    const equipmentBonus = {};
    Object.values(player.equipment).forEach(itemInstance => {
      if (!itemInstance) return;
      const item = getItem(itemInstance.itemId);
      if (!item || !item.stats) return;
      
      Object.entries(item.stats).forEach(([stat, value]) => {
        equipmentBonus[stat] = (equipmentBonus[stat] || 0) + value;
      });
    });
    
    return {
      ...player.stats,
      ...Object.fromEntries(
        Object.entries(player.stats).map(([key, value]) => [
          key,
          value + (equipmentBonus[key] || 0)
        ])
      ),
      equipmentBonus,
    };
  }, [player]);

  // Ajouter un item à l'inventaire
  const addItem = useCallback((itemId, quantity = 1) => {
    setPlayer(prev => {
      if (!prev) return null;
      
      const item = getItem(itemId);
      if (!item) return prev;
      
      // Vérifier espace disponible
      const usedSlots = prev.inventory.filter(i => !i.stackable || i.quantity >= (getItem(i.itemId).maxStack || 1)).length;
      const stackableExisting = item.stackable 
        ? prev.inventory.find(i => i.itemId === itemId && i.quantity < item.maxStack)
        : null;
      
      if (!stackableExisting && usedSlots >= prev.maxInventorySlots) {
        alert('Inventaire plein !');
        return prev;
      }
      
      let newInventory = [...prev.inventory];
      
      if (stackableExisting) {
        // Ajouter à la stack existante
        const availableSpace = item.maxStack - stackableExisting.quantity;
        const toAdd = Math.min(quantity, availableSpace);
        
        newInventory = newInventory.map(i => 
          i.instanceId === stackableExisting.instanceId
            ? { ...i, quantity: i.quantity + toAdd }
            : i
        );
        
        // Reste à ajouter dans nouveau slot
        quantity -= toAdd;
      }
      
      // Nouveaux slots pour le reste
      while (quantity > 0) {
        const toAdd = Math.min(quantity, item.maxStack || 1);
        newInventory.push(createItemInstance(itemId, toAdd));
        quantity -= toAdd;
      }
      
      return { ...prev, inventory: newInventory };
    });
  }, []);

  // Retirer un item
  const removeItem = useCallback((instanceId, quantity = 1) => {
    setPlayer(prev => {
      if (!prev) return null;
      
      const itemIndex = prev.inventory.findIndex(i => i.instanceId === instanceId);
      if (itemIndex === -1) return prev;
      
      const item = prev.inventory[itemIndex];
      const itemData = getItem(item.itemId);
      
      let newInventory = [...prev.inventory];
      
      if (item.quantity > quantity) {
        // Réduire la quantité
        newInventory[itemIndex] = { ...item, quantity: item.quantity - quantity };
      } else {
        // Retirer complètement
        newInventory.splice(itemIndex, 1);
        
        // Déséquiper si équipé
        if (item.equipped) {
          return {
            ...prev,
            inventory: newInventory,
            equipment: {
              ...prev.equipment,
              [itemData.slot]: null
            }
          };
        }
      }
      
      return { ...prev, inventory: newInventory };
    });
  }, []);

  // Équiper/Déséquiper un item
  const toggleEquip = useCallback((instanceId) => {
    setPlayer(prev => {
      if (!prev) return null;
      
      const itemIndex = prev.inventory.findIndex(i => i.instanceId === instanceId);
      if (itemIndex === -1) return prev;
      
      const itemInstance = prev.inventory[itemIndex];
      const itemData = getItem(itemInstance.itemId);
      
      if (!itemData.slot) return prev; // Pas équipable
      
      const isEquipped = itemInstance.equipped;
      let newEquipment = { ...prev.equipment };
      let newInventory = [...prev.inventory];
      
      if (isEquipped) {
        // Déséquiper
        newEquipment[itemData.slot] = null;
        newInventory[itemIndex] = { ...itemInstance, equipped: false };
      } else {
        // Équiper - déséquiper l'ancien si présent
        const currentEquipped = newEquipment[itemData.slot];
        if (currentEquipped) {
          const oldIndex = newInventory.findIndex(i => i.instanceId === currentEquipped.instanceId);
          if (oldIndex !== -1) {
            newInventory[oldIndex] = { ...newInventory[oldIndex], equipped: false };
          }
        }
        
        newEquipment[itemData.slot] = itemInstance;
        newInventory[itemIndex] = { ...itemInstance, equipped: true };
      }
      
      return {
        ...prev,
        inventory: newInventory,
        equipment: newEquipment
      };
    });
  }, []);

  // Utiliser un consommable
  const useItem = useCallback((instanceId) => {
    setPlayer(prev => {
      if (!prev) return null;
      
      const itemIndex = prev.inventory.findIndex(i => i.instanceId === instanceId);
      if (itemIndex === -1) return prev;
      
      const itemInstance = prev.inventory[itemIndex];
      const itemData = getItem(itemInstance.itemId);
      
      if (itemData.type !== 'consumable') return prev;
      
      // Appliquer effets
      let newStats = { ...prev.stats };
      if (itemData.effect.hp) {
        newStats.currentHp = Math.min(newStats.hp, newStats.currentHp + itemData.effect.hp);
      }
      if (itemData.effect.mp) {
        newStats.currentMp = Math.min(newStats.mp, newStats.currentMp + itemData.effect.mp);
      }
      
      // Retirer/consommer
      let newInventory = [...prev.inventory];
      if (itemInstance.quantity > 1) {
        newInventory[itemIndex] = { ...itemInstance, quantity: itemInstance.quantity - 1 };
      } else {
        newInventory.splice(itemIndex, 1);
      }
      
      return {
        ...prev,
        stats: newStats,
        inventory: newInventory
      };
    });
  }, []);

  const value = {
    player,
    totalStats,
    createPlayer,
    addItem,
    removeItem,
    toggleEquip,
    useItem,
    setPlayer,
  };

  return (
    <PlayerContext.Provider value={value}>
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const context = useContext(PlayerContext);
  if (!context) throw new Error('usePlayer must be used within PlayerProvider');
  return context;
}