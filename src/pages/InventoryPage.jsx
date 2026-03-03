import React from 'react';
import InventoryGrid from '../components/inventory/InventoryGrid';
import EquipmentPanel from '../components/inventory/EquipementPanel';
import CharacterStats from '../components/character/CharacterStats';

function InventoryPage() {
  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <h1 className="font-rpg text-3xl text-yellow-400 mb-6 text-center">
        🎒 Inventaire
      </h1>
      
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <InventoryGrid />
        </div>
        
        <div className="space-y-6">
          <EquipmentPanel />
          <CharacterStats />
        </div>
      </div>
    </div>
  );
}

export default InventoryPage;