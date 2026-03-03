import React, { useState } from 'react';
import TitleScreen from './components/title/TitleScreen';
import InventoryPage from './pages/InventoryPage';
import { PlayerProvider, usePlayer } from './components/contexts/PlayerContext';
import './App.css';

function GameContent() {
  const { player, createPlayer, setPlayer } = usePlayer();
  const [gameStarted, setGameStarted] = useState(false);

  const handleStartGame = (arg1, arg2) => {
    // Cas 1 : création depuis l'écran de perso -> (name, classId)
    if (typeof arg1 === 'string' && typeof arg2 === 'string') {
      const created = createPlayer(arg1, arg2);
      if (created) {
        setGameStarted(true);
      }
      return;
    }

    // Cas 2 : chargement depuis une sauvegarde -> (playerObject)
    if (arg1 && typeof arg1 === 'object' && arg1.class) {
      setPlayer(arg1);
      setGameStarted(true);
      return;
    }

    console.error('handleStartGame: arguments invalides', arg1, arg2);
  };

  if (!gameStarted || !player) {
    return <TitleScreen onStartGame={handleStartGame} />;
  }

  // Pour l'instant, on affiche directement l'inventaire
  return (
    <div className="min-h-screen bg-rpg-darker">
      <header className="bg-rpg-panel border-b-4 border-rpg-border p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="font-pixel text-yellow-400 text-lg">REACT RPG</h1>
          
          <div className="flex items-center gap-4 font-pixel text-sm">
            <span className="text-red-400">❤️ {player?.stats?.currentHp ?? 0}</span>
            <span className="text-blue-400">💙 {player?.stats?.currentMp ?? 0}</span>
            <span className="text-gold">🪙 {player?.gold ?? 0}</span>
          </div>
          
          <button 
            onClick={() => setGameStarted(false)}
            className="text-slate-400 hover:text-white text-xs"
          >
            Menu
          </button>
        </div>
      </header>

      <main>
        <InventoryPage />
      </main>
    </div>
  );
}

function App() {
  return (
    <PlayerProvider>
      <GameContent />
    </PlayerProvider>
  );
}

export default App;