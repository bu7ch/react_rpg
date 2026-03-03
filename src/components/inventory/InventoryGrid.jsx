import React, { useState } from 'react'

function InventoryGrid() {

    const [selectedSlot, setSelectedSlot] = useState(null)

    const handleSlotClick = (index) => {
        setSelectedSlot(index === selectedSlot ? null : index)
    }
    // creation de la grill de 20 slots
    const slots = Array(20).fill(null)
    player.inventory.forEach((item, index) => {
        if (index < 20) slots[index] = item;
    })
    return (
        <div className="grid grid-cols-1 lg:grid:cols-3 gap-6">
            <h2 className="font-rpg text-yellow-400 text-lg mb-4 flex items-center gap-2">
                Inventaire
                <span className="text-slate-500 text-sm font-pixel">
                    ({player.inventory.length}/{player.maxInventorySlots}})
                </span>
            </h2>

            <div className="grid grid-cols-5 gap-2 md:gap-3">
                {slots.map((item, index) => {
                    <ItemSlot
                        key={index}
                        itemInstance={item}
                        isSelected={selectedSlot === index}
                        onClick={() => handleSlotClick(index)}
                    />
                })}
            </div>
            {/* Légende */}
            <div className="mt flex flex-wrap gap-3 text-xs font-pixel">
                <span className="text-common">Comun</span>
                <span className="text-uncommon">Inhabituel</span>
                <span className="text-rare">Rare</span>
                <span className="text-epic">Epique</span>
                <span className="text-legendary">Légendaire</span>
            </div>
            <div className="lg:col-span-1">
                <ItemDetails 
                itemInstance={selectedItem}
                onEquip={handleEquip}
                onDrop={handleDrop}
                />
            </div>
        </div>
    )
}

export default InventoryGrid