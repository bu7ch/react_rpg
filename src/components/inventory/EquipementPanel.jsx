import React from 'react';
import { usePlayer } from '../contexts/PlayerContext';
import { getItem } from '../../data/items';
import { RpgPanel } from '../ui/RpgPanel';
import { cn } from '../../lib/utils';

const EQUIPMENT_SLOTS = [
  { key: 'hand', label: 'Main', emoji: '⚔️' },
  { key: 'body', label: 'Armure', emoji: '🛡️' },
  { key: 'ring', label: 'Anneau', emoji: '💍' },
  { key: 'neck', label: 'Amulette', emoji: '📿' },
];

function EquipmentSlot({ slotKey, label, emoji, itemInstance, onClick }) {
  const item = itemInstance ? getItem(itemInstance.itemId) : null;

  return (
    <div 
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 p-3 rounded-rpg border-2 cursor-pointer",
        "transition-all hover:border-rpg-border",
        item 
          ? `rarity-${item.rarity} bg-rpg-dark/50`
          : "bg-rpg-dark/30 border-rpg-border/50"
      )}
    >
      <div className={cn(
        "w-12 h-12 flex items-center justify-center text-2xl rounded border-2",
        item ? "border-current" : "border-rpg-border/50 text-slate-600"
      )}>
        {item ? item.emoji : emoji}
      </div>
      
      <div className="flex-1 min-w-0">
        <p className="text-xs text-slate-500 font-pixel uppercase">{label}</p>
        <p className={cn(
          "font-rpg text-sm truncate",
          item ? `text-${item.rarity}` : "text-slate-600"
        )}>
          {item ? item.name : "Vide"}
        </p>
      </div>
    </div>
  );
}

function EquipmentPanel() {
  const { player, toggleEquip } = usePlayer();

  if (!player) {
    return null;
  }

  const handleSlotClick = (slotKey) => {
    const equipped = player.equipment[slotKey];
    if (equipped) {
      toggleEquip(equipped.instanceId);
    }
  };

  return (
    <RpgPanel>
      <h2 className="font-rpg text-yellow-400 text-lg mb-4">
        ⚔️ Équipement
      </h2>
      
      <div className="space-y-3">
        {EQUIPMENT_SLOTS.map(slot => (
          <EquipmentSlot
            key={slot.key}
            slotKey={slot.key}
            label={slot.label}
            emoji={slot.emoji}
            itemInstance={player.equipment[slot.key]}
            onClick={() => handleSlotClick(slot.key)}
          />
        ))}
      </div>
    </RpgPanel>
  );
}

export default EquipmentPanel;