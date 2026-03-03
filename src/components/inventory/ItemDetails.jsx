import React from 'react';
import { getItem } from '../../data/items';
import RpgButton from '../ui/RpgButton';
import { cn } from '../../lib/utils';

function ItemDetails({ itemInstance, onEquip, onUse, onDrop }) {
  if (!itemInstance) {
    return (
      <div className="rpg-panel h-full flex items-center justify-center text-slate-500">
        <p className="font-pixel text-sm">Sélectionnez un item</p>
      </div>
    );
  }

  const item = getItem(itemInstance.itemId);
  if (!item) {
    return null;
  }
  const rarityClass = `rarity-${item.rarity}`;

  return (
    <div className="rpg-panel space-y-4">
      {/* Header */}
      <div className="flex items-start gap-4 pb-4 border-b border-rpg-border">
        <div className={cn(
          "w-20 h-20 flex items-center justify-center text-5xl rounded-rpg border-4",
          rarityClass
        )}>
          {item.emoji}
        </div>
        
        <div className="flex-1">
          <h3 className={cn("font-rpg text-xl", `text-${item.rarity}`)}>
            {item.name}
          </h3>
          <p className="text-slate-400 text-sm capitalize">{item.type}</p>
          {item.stackable && (
            <p className="text-slate-500 text-xs font-pixel mt-1">
              Quantité: {itemInstance.quantity}
            </p>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="text-slate-300 text-sm leading-relaxed">
        {item.description}
      </p>

      {/* Stats */}
      {item.stats && (
        <div className="space-y-2">
          <h4 className="font-pixel text-xs text-slate-500 uppercase tracking-wider">
            Statistiques
          </h4>
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(item.stats).map(([stat, value]) => (
              <div 
                key={stat}
                className={cn(
                  "flex justify-between px-3 py-2 rounded bg-rpg-dark/50 text-sm",
                  value > 0 ? "text-green-400" : "text-red-400"
                )}
              >
                <span className="text-slate-400 capitalize">{stat}</span>
                <span>{value > 0 ? '+' : ''}{value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Effet consommable */}
      {item.effect && (
        <div className="bg-green-900/20 border border-green-700/50 rounded-rpg p-3">
          <h4 className="font-pixel text-xs text-green-500 uppercase mb-2">Effet</h4>
          {item.effect.hp && (
            <p className="text-green-400 text-sm">❤️ +{item.effect.hp} PV</p>
          )}
          {item.effect.mp && (
            <p className="text-blue-400 text-sm">💙 +{item.effect.mp} PM</p>
          )}
        </div>
      )}

      {/* Prix */}
      <div className="text-slate-500 text-sm">
        Valeur: <span className="text-gold font-pixel">{item.price} 🪙</span>
      </div>

      {/* Actions */}
      <div className="space-y-2 pt-4 border-t border-rpg-border">
        {item.type === 'consumable' && (
          <RpgButton 
            variant="primary" 
            className="w-full"
            onClick={onUse}
          >
            🍷 Utiliser
          </RpgButton>
        )}
        
        {item.slot && (
          <RpgButton 
            variant={itemInstance.equipped ? "outline" : "gold"}
            className="w-full"
            onClick={onEquip}
          >
            {itemInstance.equipped ? '⬇️ Déséquiper' : '⬆️ Équiper'}
          </RpgButton>
        )}
        
        <RpgButton 
          variant="danger" 
          size="sm"
          className="w-full"
          onClick={onDrop}
        >
          🗑️ Jeter
        </RpgButton>
      </div>
    </div>
  );
}

export default ItemDetails;