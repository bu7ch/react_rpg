import React, { useState } from 'react';
import { usePlayer } from '../contexts/PlayerContext';
import ItemSlot from './ItemSlot';
import ItemDetails from './ItemDetails';
import { RpgPanel } from '../ui/RpgPanel';

function InventoryGrid() {
  const { player, toggleEquip, useItem, removeItem } = usePlayer();
  if (!player) {
    return null;
  }
  const [selectedSlot, setSelectedSlot] = useState(null);

  const selectedItem = selectedSlot !== null 
    ? player.inventory[selectedSlot] 
    : null;

  const handleSlotClick = (index) => {
    setSelectedSlot(index === selectedSlot ? null : index);
  };

  const handleEquip = () => {
    if (!selectedItem) return;
    toggleEquip(selectedItem.instanceId);
  };

  const handleUse = () => {
    if (!selectedItem) return;
    useItem(selectedItem.instanceId);
    // Réinitialiser sélection si plus d'item
    if (selectedItem.quantity <= 1) {
      setSelectedSlot(null);
    }
  };

  const handleDrop = () => {
    if (!selectedItem) return;
    if (confirm(`Jeter ${selectedItem.name} ?`)) {
      removeItem(selectedItem.instanceId);
      setSelectedSlot(null);
    }
  };

  // Créer grille de 20 slots
  const slots = Array(20).fill(null);
  player.inventory.forEach((item, index) => {
    if (index < 20) slots[index] = item;
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Grille d'inventaire */}
      <RpgPanel className="lg:col-span-2">
        <h2 className="font-rpg text-yellow-400 text-lg mb-4 flex items-center gap-2">
          🎒 Inventaire 
          <span className="text-slate-500 text-sm font-pixel">
            ({player.inventory.length}/{player.maxInventorySlots})
          </span>
        </h2>
        
        <div className="grid grid-cols-5 gap-2 md:gap-3">
          {slots.map((item, index) => (
            <ItemSlot
              key={index}
              itemInstance={item}
              isSelected={selectedSlot === index}
              onClick={() => handleSlotClick(index)}
            />
          ))}
        </div>
        
        {/* Légende */}
        <div className="mt-4 flex flex-wrap gap-3 text-xs font-pixel">
          <span className="text-common">● Commun</span>
          <span className="text-uncommon">● Inhabituel</span>
          <span className="text-rare">● Rare</span>
          <span className="text-epic">● Épique</span>
          <span className="text-legendary">● Légendaire</span>
        </div>
      </RpgPanel>

      {/* Détails item */}
      <div className="lg:col-span-1">
        <ItemDetails 
          itemInstance={selectedItem}
          onEquip={handleEquip}
          onUse={handleUse}
          onDrop={handleDrop}
        />
      </div>
    </div>
  );
}

export default InventoryGrid;