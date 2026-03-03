import React from 'react';
import { usePlayer } from '../contexts/PlayerContext';
import { RpgPanel } from '../ui/RpgPanel';
import { CLASSES } from '../../data/classes';
import { cn } from '../../lib/utils';

function StatBar({ label, current, max, color, icon }) {
  const percentage = Math.min(100, (current / max) * 100);
  
  const colors = {
    red: 'bg-gradient-to-r from-red-600 to-red-400',
    blue: 'bg-gradient-to-r from-blue-600 to-blue-400',
    yellow: 'bg-gradient-to-r from-yellow-600 to-yellow-400',
    purple: 'bg-gradient-to-r from-purple-600 to-purple-400',
  };

  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs font-pixel">
        <span className="text-slate-400">{icon} {label}</span>
        <span className="text-white">{Math.floor(current)}/{Math.floor(max)}</span>
      </div>
      <div className="h-3 bg-rpg-darker rounded-full border border-rpg-border overflow-hidden">
        <div 
          className={cn("h-full transition-all duration-500", colors[color])}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

function CharacterStats() {
  const { player, totalStats } = usePlayer();
  if (!player || !totalStats) {
    return null;
  }

  const classData = CLASSES.find(c => c.id === player.class);
  if (!classData) {
    return null;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <RpgPanel className="flex items-center gap-4">
        <div 
          className="w-20 h-20 rounded-full border-4 flex items-center justify-center text-4xl"
          style={{ borderColor: classData.color }}
        >
          {player.emoji}
        </div>
        
        <div className="flex-1">
          <h2 className="font-rpg text-2xl text-white">{player.name}</h2>
          <p style={{ color: classData.color }} className="font-pixel text-sm uppercase">
            {player.className} Niveau {player.level}
          </p>
          
          {/* XP Bar */}
          <div className="mt-2">
            <div className="flex justify-between text-xs font-pixel text-slate-400 mb-1">
              <span>⭐ XP</span>
              <span>{player.xp}/{player.xpToNext}</span>
            </div>
            <div className="h-2 bg-rpg-darker rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-purple-600 to-purple-400"
                style={{ width: `${(player.xp / player.xpToNext) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </RpgPanel>

      {/* Stats vitaux */}
      <RpgPanel>
        <h3 className="font-rpg text-yellow-400 mb-4">❤️ Vitalité</h3>
        <div className="space-y-3">
          <StatBar 
            label="PV" 
            current={totalStats.currentHp} 
            max={totalStats.hp} 
            color="red"
            icon="❤️"
          />
          <StatBar 
            label="PM" 
            current={totalStats.currentMp} 
            max={totalStats.mp} 
            color="blue"
            icon="💙"
          />
        </div>
      </RpgPanel>

      {/* Stats détaillées */}
      <RpgPanel>
        <h3 className="font-rpg text-yellow-400 mb-4">📊 Caractéristiques</h3>
        
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'Force', value: player.baseStats.strength, bonus: totalStats.equipmentBonus?.strength, icon: '⚔️' },
            { label: 'Agilité', value: player.baseStats.agility, bonus: totalStats.equipmentBonus?.agility, icon: '💨' },
            { label: 'Intelligence', value: player.baseStats.intelligence, bonus: totalStats.equipmentBonus?.intelligence, icon: '🧠' },
            { label: 'Vitalité', value: player.baseStats.vitality, bonus: totalStats.equipmentBonus?.vitality, icon: '❤️' },
            { label: 'Chance', value: player.baseStats.luck, bonus: totalStats.equipmentBonus?.luck, icon: '🍀' },
          ].map(stat => (
            <div key={stat.label} className="flex justify-between items-center bg-rpg-dark/50 px-3 py-2 rounded">
              <span className="text-slate-400 text-sm">{stat.icon} {stat.label}</span>
              <div className="text-right">
                <span className="text-white font-rpg">{stat.value}</span>
                {stat.bonus > 0 && (
                  <span className="text-green-400 text-sm ml-1">+{stat.bonus}</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Stats dérivées */}
        <div className="mt-4 pt-4 border-t border-rpg-border grid grid-cols-2 gap-3">
          <div className="flex justify-between px-3 py-2 bg-rpg-dark/30 rounded">
            <span className="text-slate-400 text-sm">🗡️ Attaque</span>
            <span className="text-white font-rpg">{totalStats.attack}</span>
          </div>
          <div className="flex justify-between px-3 py-2 bg-rpg-dark/30 rounded">
            <span className="text-slate-400 text-sm">🛡️ Défense</span>
            <span className="text-white font-rpg">{totalStats.defense}</span>
          </div>
        </div>
      </RpgPanel>

      {/* Or */}
      <RpgPanel className="flex items-center justify-between">
        <span className="font-rpg text-yellow-400">💰 Trésor</span>
        <span className="font-pixel text-2xl text-gold">{player.gold} 🪙</span>
      </RpgPanel>
    </div>
  );
}

export default CharacterStats;