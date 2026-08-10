import React, { useState } from 'react';
import { Theme } from '../utils/questionGenerator';
import { RPGBattle } from './RPGBattle';
import { PixelButton, PixelCard } from './UI';
import { Heart, Zap, Coins, Star, Map as MapIcon, Box, Tent, Skull } from 'lucide-react';
import { PlayerAvatar } from '../types';

import pirateBg from '../assets/images/pirate_sunset_1786357808221.jpg';
import medievalBg from '../assets/images/medieval_castle_1786357825318.jpg';
import cyberpunkBg from '../assets/images/cyberpunk_city_1786357840498.jpg';

const BG_MAP = {
  pirate: pirateBg,
  medieval: medievalBg,
  cyberpunk: cyberpunkBg
};

interface RPGGameProps {
  theme: Theme;
  age: number;
  avatar: PlayerAvatar;
  onBack: () => void;
}

export type NodeType = 'battle' | 'elite' | 'boss' | 'chest' | 'rest';

export interface MapNode {
  id: number;
  type: NodeType;
  status: 'locked' | 'available' | 'completed';
  x: number;
  y: number;
}

const INITIAL_NODES: MapNode[] = [
  { id: 1, type: 'battle', status: 'available', x: 20, y: 80 },
  { id: 2, type: 'chest', status: 'locked', x: 40, y: 60 },
  { id: 3, type: 'battle', status: 'locked', x: 60, y: 70 },
  { id: 4, type: 'elite', status: 'locked', x: 80, y: 50 },
  { id: 5, type: 'rest', status: 'locked', x: 60, y: 30 },
  { id: 6, type: 'battle', status: 'locked', x: 40, y: 20 },
  { id: 7, type: 'boss', status: 'locked', x: 80, y: 15 },
];

export const RPGGame: React.FC<RPGGameProps> = ({ theme, age, avatar, onBack }) => {
  const [nodes, setNodes] = useState<MapNode[]>(INITIAL_NODES);
  const [currentView, setCurrentView] = useState<'map' | 'battle' | 'event'>('map');
  const [activeNode, setActiveNode] = useState<MapNode | null>(null);

  // Player Stats
  const [level, setLevel] = useState(1);
  const [xp, setXp] = useState(0);
  const [gold, setGold] = useState(0);
  const [maxPlayerHp, setMaxPlayerHp] = useState(5);
  const [playerHp, setPlayerHp] = useState(5);
  const [maxPlayerMp, setMaxPlayerMp] = useState(3);
  const [playerMp, setPlayerMp] = useState(3);
  const [potions, setPotions] = useState(2);

  const [eventMessage, setEventMessage] = useState<string>('');

  const xpNeeded = level * 3 + 2;

  const handleNodeClick = (node: MapNode) => {
    if (node.status !== 'available') return;
    setActiveNode(node);
    if (node.type === 'battle' || node.type === 'elite' || node.type === 'boss') {
      setCurrentView('battle');
    } else {
      handleEvent(node);
      setCurrentView('event');
    }
  };

  const handleEvent = (node: MapNode) => {
    if (node.type === 'chest') {
      const foundGold = level * 10 + 5;
      setGold(g => g + foundGold);
      setPotions(p => p + 1);
      setEventMessage(`Você encontrou um baú! +${foundGold} Ouro, +1 Poção`);
    } else if (node.type === 'rest') {
      setPlayerHp(maxPlayerHp);
      setPlayerMp(maxPlayerMp);
      setEventMessage('Você descansou no acampamento. HP e MP totalmente restaurados!');
    }
  };

  const completeActiveNode = () => {
    if (!activeNode) return;
    
    setNodes(prev => prev.map(n => {
      if (n.id === activeNode.id) return { ...n, status: 'completed' };
      if (n.id === activeNode.id + 1) return { ...n, status: 'available' };
      return n;
    }));
    
    setActiveNode(null);
    setCurrentView('map');
    
    if (activeNode.type === 'boss') {
      alert("Parabéns! Você completou esta era!");
      onBack();
    }
  };

  const handleBattleWin = (gainedXp: number, gainedGold: number) => {
    setGold(g => g + gainedGold);
    
    let currentXp = xp + gainedXp;
    let currentLevel = level;
    let currentMaxHp = maxPlayerHp;
    let currentMaxMp = maxPlayerMp;
    
    if (currentXp >= xpNeeded) {
      currentLevel++;
      currentXp -= xpNeeded;
      currentMaxHp += 2;
      currentMaxMp += 1;
      alert(`Subiu para o Nível ${currentLevel}!`);
      setPlayerHp(currentMaxHp);
      setPlayerMp(currentMaxMp);
      setMaxPlayerHp(currentMaxHp);
      setMaxPlayerMp(currentMaxMp);
    }
    setXp(currentXp);
    setLevel(currentLevel);
    completeActiveNode();
  };

  const handleBattleLose = () => {
    alert("Você foi derrotado! Retornando ao início do mapa.");
    setNodes(INITIAL_NODES);
    setPlayerHp(maxPlayerHp);
    setPlayerMp(maxPlayerMp);
    setPotions(2);
    setGold(Math.floor(gold / 2));
    setCurrentView('map');
    setActiveNode(null);
  };

  const getNodeIcon = (type: NodeType) => {
    switch(type) {
      case 'battle': return <Skull className="w-6 h-6 text-red-400" />;
      case 'elite': return <Skull className="w-8 h-8 text-purple-500" />;
      case 'boss': return <Skull className="w-10 h-10 text-red-600" />;
      case 'chest': return <Box className="w-6 h-6 text-yellow-400" />;
      case 'rest': return <Tent className="w-6 h-6 text-green-400" />;
    }
  };

  return (
    <div 
      className="min-h-screen w-full flex flex-col p-2 md:p-4 transition-all duration-1000"
      style={{ backgroundImage: `url(${BG_MAP[theme]})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      {/* Top HUD */}
      <div className="flex justify-between items-start z-10 w-full mb-4">
        <PixelButton variant={theme} onClick={onBack} className="text-xs md:text-base py-1 px-2">&lt; Menu</PixelButton>
        <div className="flex gap-2 md:gap-4 flex-wrap justify-end">
          <div className="bg-black/80 border-2 border-white p-2 rounded pixel-border flex items-center gap-2">
            <Heart className="text-red-500 fill-red-500 w-4 h-4 md:w-5 md:h-5" />
            <span className="text-sm md:text-lg text-white font-bold">{playerHp}/{maxPlayerHp}</span>
          </div>
          <div className="bg-black/80 border-2 border-white p-2 rounded pixel-border flex items-center gap-2">
            <Zap className="text-blue-500 fill-blue-500 w-4 h-4 md:w-5 md:h-5" />
            <span className="text-sm md:text-lg text-white font-bold">{playerMp}/{maxPlayerMp}</span>
          </div>
          <div className="bg-black/80 border-2 border-yellow-500 p-2 rounded pixel-border flex items-center gap-2">
            <Coins className="text-yellow-400 w-4 h-4 md:w-5 md:h-5" />
            <span className="text-sm md:text-lg text-white font-bold">{gold}</span>
          </div>
          <div className="bg-black/80 border-2 border-blue-500 p-2 rounded pixel-border flex items-center gap-2">
            <Star className="text-blue-400 w-4 h-4 md:w-5 md:h-5" />
            <span className="text-sm md:text-lg text-white font-bold">Nvl {level}</span>
            <div className="w-16 md:w-24 h-2 bg-gray-700 rounded-full ml-2 overflow-hidden hidden sm:block">
              <div className="h-full bg-blue-400" style={{ width: `${(xp / xpNeeded) * 100}%` }} />
            </div>
          </div>
        </div>
      </div>

      {currentView === 'map' && (
        <div className="flex-1 flex flex-col items-center justify-center w-full max-w-4xl mx-auto">
          <PixelCard variant={theme} title="Mapa da Região" className="w-full h-[60vh] relative overflow-hidden bg-black/80 shadow-2xl">
            {/* Draw lines between nodes */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
              {nodes.map((node, i) => {
                if (i === nodes.length - 1) return null;
                const nextNode = nodes[i + 1];
                const isActivePath = node.status === 'completed' && nextNode.status !== 'locked';
                return (
                  <line 
                    key={`line-${node.id}`}
                    x1={`${node.x}%`} y1={`${node.y}%`}
                    x2={`${nextNode.x}%`} y2={`${nextNode.y}%`}
                    stroke={isActivePath ? '#fff' : '#444'} 
                    strokeWidth="4" 
                    strokeDasharray={isActivePath ? 'none' : '5,5'}
                  />
                );
              })}
            </svg>

            {/* Draw nodes */}
            {nodes.map(node => (
              <button
                key={node.id}
                onClick={() => handleNodeClick(node)}
                disabled={node.status !== 'available'}
                className={`absolute w-12 h-12 md:w-16 md:h-16 -ml-6 -mt-6 md:-ml-8 md:-mt-8 rounded-full border-4 flex items-center justify-center z-10 transition-all ${
                  node.status === 'completed' ? 'bg-gray-800 border-gray-600 opacity-50' :
                  node.status === 'available' ? 'bg-black border-white hover:scale-110 cursor-pointer shadow-[0_0_15px_rgba(255,255,255,0.8)] animate-pulse' :
                  'bg-black/50 border-gray-800 cursor-not-allowed opacity-30'
                }`}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
              >
                {getNodeIcon(node.type)}
              </button>
            ))}
          </PixelCard>
        </div>
      )}

      {currentView === 'event' && activeNode && (
        <div className="flex-1 flex flex-col items-center justify-center w-full max-w-2xl mx-auto">
          <PixelCard variant={theme} title="Evento" className="w-full text-center p-8">
            <div className="flex justify-center mb-6">
              {getNodeIcon(activeNode.type)}
            </div>
            <p className="text-xl md:text-2xl text-white mb-8 pixel-text-shadow leading-relaxed">
              {eventMessage}
            </p>
            <PixelButton variant={theme} onClick={completeActiveNode} className="px-8 py-3 text-xl">
              Continuar
            </PixelButton>
          </PixelCard>
        </div>
      )}

      {currentView === 'battle' && activeNode && (
        <RPGBattle 
          theme={theme} 
          age={age} 
          avatar={avatar}
          nodeType={activeNode.type as 'battle' | 'elite' | 'boss'}
          level={level}
          playerState={{ hp: playerHp, maxHp: maxPlayerHp, mp: playerMp, maxMp: maxPlayerMp, potions }}
          onStateChange={(updates) => {
            if (updates.hp !== undefined) setPlayerHp(updates.hp);
            if (updates.mp !== undefined) setPlayerMp(updates.mp);
            if (updates.potions !== undefined) setPotions(updates.potions);
          }}
          onWin={handleBattleWin}
          onLose={handleBattleLose}
        />
      )}
    </div>
  );
};
