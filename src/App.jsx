import React, { useState } from 'react';
import TitleScreen from './components/title/TitleScreen';
import './App.css';

function App() {
  const [gameState, setGameState] = useState('title'); // 'title' | 'game'
  const [player, setPlayer] = useState(null);

  const handleStartGame = (newPlayer) => {
    setPlayer(newPlayer);
    setGameState('game');
    // Sauvegarde auto
    localStorage.setItem('rpg_save', JSON.stringify({ player: newPlayer, timestamp: Date.now() }));
  };

  return (
    <div className="min-h-screen bg-rpg-darker text-white font-ui">
      {gameState === 'title' ? (
        <TitleScreen onStartGame={handleStartGame} />
      ) : (
        <div className="p-8 text-center">
          <h1 className="font-rpg text-3xl text-yellow-400 mb-4">
            Phase 2 à venir...
          </h1>
          <p className="text-slate-400 mb-4">
            Bienvenue, <span className="text-white font-bold">{player?.name}</span> !
          </p>
          <pre className="bg-slate-900 p-4 rounded-lg text-left text-sm text-green-400 overflow-auto max-w-lg mx-auto">
            {JSON.stringify(player, null, 2)}
          </pre>
          <button 
            onClick={() => setGameState('title')}
            className="mt-8 px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded font-pixel text-sm uppercase"
          >
            ← Retour au menu
          </button>
        </div>
      )}
    </div>
  );
}

export default App;