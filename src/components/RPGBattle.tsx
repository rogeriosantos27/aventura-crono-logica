import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PixelButton, PixelCard } from './UI';
import { Heart, Trophy, ShieldAlert, Swords, Skull, Ghost, Cpu, Shell, Flame, Bot, Shield, Zap, Sparkles, Coins, Star, FlaskConical } from 'lucide-react';
import { generateQuestion, Question, Theme } from '../utils/questionGenerator';
import { ProfessorRogerio } from './ProfessorRogerio';
import { FloatingText } from './FloatingText';
import { PlayerAvatar } from '../types';
import { AVATAR_IMAGES } from '../utils/avatars';
import * as Icons from 'lucide-react';

const ENEMIES = {
  pirate: {
    battle: [
      { name: "Esqueleto Marujo", maxHp: 3, icon: Skull, color: "text-gray-300" },
      { name: "Papagaio Zumbi", maxHp: 2, icon: Ghost, color: "text-teal-300" },
    ],
    elite: [
      { name: "Imediato Fantasma", maxHp: 6, icon: Ghost, color: "text-purple-400" },
    ],
    boss: [
      { name: "Capitão Caveira", maxHp: 12, icon: Skull, color: "text-red-500" },
    ]
  },
  medieval: {
    battle: [
      { name: "Goblin Ladrão", maxHp: 3, icon: Ghost, color: "text-green-500" },
      { name: "Lobo Faminto", maxHp: 2, icon: Skull, color: "text-stone-400" },
    ],
    elite: [
      { name: "Cavaleiro Negro", maxHp: 6, icon: ShieldAlert, color: "text-purple-400" },
    ],
    boss: [
      { name: "Dragão Ancião", maxHp: 12, icon: Flame, color: "text-red-500" },
    ]
  },
  cyberpunk: {
    battle: [
      { name: "Drone Vigia", maxHp: 3, icon: Cpu, color: "text-cyan-400" },
      { name: "Rato de Esgoto", maxHp: 2, icon: Bot, color: "text-stone-400" },
    ],
    elite: [
      { name: "Ninja Ciborgue", maxHp: 6, icon: Swords, color: "text-purple-400" },
    ],
    boss: [
      { name: "IA Corrompida MEGA", maxHp: 12, icon: Bot, color: "text-red-500" },
    ]
  }
};

type BattlePhase = 'menu' | 'question' | 'animating';
type ActionType = 'attack' | 'special' | 'heal' | null;

interface PlayerState {
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  potions: number;
}

interface RPGBattleProps {
  theme: Theme;
  age: number;
  avatar: PlayerAvatar;
  nodeType: 'battle' | 'elite' | 'boss';
  level: number;
  playerState: PlayerState;
  onStateChange: (updates: Partial<PlayerState>) => void;
  onWin: (xp: number, gold: number) => void;
  onLose: () => void;
}

export const RPGBattle: React.FC<RPGBattleProps> = ({ 
  theme, age, avatar, nodeType, level, playerState, onStateChange, onWin, onLose 
}) => {
  const [phase, setPhase] = useState<BattlePhase>('menu');
  const [selectedAction, setSelectedAction] = useState<ActionType>(null);
  const [question, setQuestion] = useState<Question | null>(null);
  const [guess, setGuess] = useState<string>('');
  
  // Enemy Setup
  const [currentEnemy, setCurrentEnemy] = useState(() => {
    const list = ENEMIES[theme][nodeType];
    const enemy = list[Math.floor(Math.random() * list.length)];
    // Scale enemy HP with level
    return { ...enemy, maxHp: enemy.maxHp + Math.floor(level * 1.5) };
  });
  
  const [enemyHp, setEnemyHp] = useState(currentEnemy.maxHp);
  
  // Effects & UI
  const [showRogerio, setShowRogerio] = useState(false);
  const [battleMessage, setBattleMessage] = useState<string | null>(`Um ${currentEnemy.name} apareceu!`);
  const [animState, setAnimState] = useState<'idle' | 'playerAttack' | 'enemyAttack' | 'enemyDefeated' | 'playerHeal'>('idle');
  const [playerDamage, setPlayerDamage] = useState<{id: number, val: number, color?: string}[]>([]);
  const [enemyDamage, setEnemyDamage] = useState<{id: number, val: number, color?: string}[]>([]);
  const [shake, setShake] = useState(false);

  const EnemyIcon = currentEnemy.icon;
  const currentImage = AVATAR_IMAGES[avatar.class][avatar.gender][avatar.skin];

  useEffect(() => {
    // Clear initial encounter message after 2s
    const timer = setTimeout(() => {
      if (battleMessage === `Um ${currentEnemy.name} apareceu!`) {
        setBattleMessage(null);
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 400);
  };

  const handleActionSelect = (action: ActionType) => {
    if (action === 'special' && playerState.mp < 1) {
      setBattleMessage("Mana insuficiente!");
      setTimeout(() => setBattleMessage(null), 1500);
      return;
    }
    if (action === 'heal' && playerState.potions < 1) {
      setBattleMessage("Sem poções!");
      setTimeout(() => setBattleMessage(null), 1500);
      return;
    }
    
    const qAge = action === 'special' ? age + 1 : age;
    setQuestion(generateQuestion(theme, qAge));
    setSelectedAction(action);
    setGuess('');
    setPhase('question');
  };

  const handleGuess = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question || phase !== 'question') return;
    
    const numGuess = parseInt(guess);
    if (isNaN(numGuess)) return;

    setPhase('animating');

    if (numGuess === question.answer) {
      // CORRECT
      if (selectedAction === 'attack') {
        const damage = 2 + Math.floor(level / 2);
        executeAttack(damage);
      } else if (selectedAction === 'special') {
        onStateChange({ mp: playerState.mp - 1 });
        const damage = 5 + level;
        executeAttack(damage);
      } else if (selectedAction === 'heal') {
        onStateChange({ potions: playerState.potions - 1 });
        executeHeal();
      }
    } else {
      // WRONG
      executeEnemyAttack();
    }
  };

  const executeAttack = (damage: number) => {
    setAnimState('playerAttack');
    setBattleMessage(selectedAction === 'special' ? "Ataque Crítico!" : "Bom Golpe!");
    
    setTimeout(() => {
      triggerShake();
      const newHp = Math.max(0, enemyHp - damage);
      setEnemyHp(newHp);
      setEnemyDamage(prev => [...prev, { id: Date.now(), val: damage, color: selectedAction === 'special' ? 'text-purple-400' : 'text-yellow-400' }]);
      
      // Gain 1 MP on normal attack
      if (selectedAction === 'attack') {
        onStateChange({ mp: Math.min(playerState.maxMp, playerState.mp + 1) });
      }

      if (newHp <= 0) {
        setAnimState('enemyDefeated');
        setBattleMessage(`${currentEnemy.name} Derrotado!`);
        
        // Calculate Rewards
        const goldGain = getRandomInt(5, 10) * (nodeType === 'boss' ? 5 : nodeType === 'elite' ? 3 : 1);
        const xpGain = currentEnemy.maxHp;
        
        setTimeout(() => {
          onWin(xpGain, goldGain);
        }, 2000);
        
      } else {
        setTimeout(() => {
          setAnimState('idle');
          setPhase('menu');
        }, 1000);
      }
    }, 400);
  };

  const executeHeal = () => {
    setAnimState('playerHeal');
    setBattleMessage("Recuperou HP!");
    
    setTimeout(() => {
      const healAmount = Math.floor(playerState.maxHp * 0.5); // Heal 50% max HP
      const newHp = Math.min(playerState.maxHp, playerState.hp + healAmount);
      const actualHeal = newHp - playerState.hp;
      onStateChange({ hp: newHp });
      setPlayerDamage(prev => [...prev, { id: Date.now(), val: actualHeal, color: 'text-green-400' }]);
      
      setTimeout(() => {
        setAnimState('idle');
        setPhase('menu');
      }, 1000);
    }, 400);
  };

  const executeEnemyAttack = () => {
    setAnimState('enemyAttack');
    setBattleMessage(`${currentEnemy.name} Atacou!`);
    
    setTimeout(() => {
      triggerShake();
      const damage = (nodeType === 'boss' ? 3 : nodeType === 'elite' ? 2 : 1) + Math.floor(level / 3);
      const newPlayerHp = playerState.hp - damage;
      onStateChange({ hp: newPlayerHp });
      setPlayerDamage(prev => [...prev, { id: Date.now(), val: damage, color: 'text-red-500' }]);
      
      setTimeout(() => {
        setShowRogerio(true);
      }, 1000);
    }, 400);
  };

  const handleRogerioClose = () => {
    setShowRogerio(false);
    setGuess('');
    setBattleMessage(null);
    if (playerState.hp <= 0) {
      onLose();
    } else {
      setAnimState('idle');
      setPhase('menu');
    }
  };

  const getRandomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

  return (
    <div className={`flex-1 flex flex-col w-full h-full ${shake ? 'animate-shake' : ''}`}>
      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-5xl mx-auto gap-4 md:gap-8">
        
        <div className="flex flex-row items-end justify-between w-full px-2 md:px-12">
          {/* Player Side */}
          <div className="flex flex-col items-center gap-2">
            <motion.div 
              animate={{ 
                x: animState === 'playerAttack' ? [0, 80, 0] : 0,
                rotate: animState === 'enemyAttack' ? [-10, 10, -10, 10, 0] : 0,
                scale: animState === 'playerHeal' ? [1, 1.2, 1] : 1,
              }}
              transition={{ duration: 0.3 }}
              className="mt-4 relative"
            >
              <AnimatePresence>
                {playerDamage.map(d => (
                  <div key={d.id} className="absolute inset-0 flex items-center justify-center pointer-events-none z-50">
                    <FloatingText id={d.id} text={`${d.color === 'text-green-400' ? '+' : '-'}${d.val}`} color={d.color || "text-red-500"} onComplete={() => setPlayerDamage(prev => prev.filter(x => x.id !== d.id))} />
                  </div>
                ))}
              </AnimatePresence>
              <div className={`w-28 h-28 md:w-40 md:h-40 ${avatar.bgColor} border-4 ${avatar.borderColor} rounded-full flex items-center justify-center ${animState === 'playerHeal' ? 'shadow-[0_0_30px_rgba(74,222,128,0.8)]' : avatar.shadow}`}>
                <img src={currentImage} alt="Hero" className="w-full h-full object-cover rounded-full" />
              </div>
            </motion.div>
          </div>

          {/* Center Message */}
          <div className="flex-1 flex justify-center items-center px-4 h-32">
            <AnimatePresence>
              {battleMessage && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.5, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.5 }}
                  className="bg-black/90 border-2 border-white p-3 md:p-6 rounded pixel-border text-center shadow-2xl z-50"
                >
                  <p className="text-xl md:text-3xl font-bold text-white pixel-text-shadow">
                    {battleMessage}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Enemy Side */}
          <div className="flex flex-col items-center gap-2">
            <div className="bg-black/80 border-2 border-red-500 p-3 rounded pixel-border flex flex-col items-end gap-2 w-32 md:w-48 shadow-lg">
              <div className="w-full flex justify-between items-center">
                <span className="text-red-400 font-bold text-xs">{enemyHp}/{currentEnemy.maxHp}</span>
                <span className="text-white font-bold text-xs md:text-sm text-right line-clamp-1">{currentEnemy.name}</span>
              </div>
              <div className="w-full h-3 md:h-4 bg-gray-800 border-2 border-gray-600 rounded">
                 <div className="h-full bg-red-500 transition-all duration-300" style={{ width: `${(enemyHp / currentEnemy.maxHp) * 100}%` }} />
              </div>
            </div>

            <motion.div 
              animate={{ 
                x: animState === 'enemyAttack' ? [0, -80, 0] : 0,
                rotate: animState === 'playerAttack' ? [-10, 10, -10, 10, 0] : 0,
                opacity: animState === 'enemyDefeated' ? [1, 0] : 1,
                scale: animState === 'enemyDefeated' ? [1, 0] : 1
              }}
              transition={{ duration: 0.3 }}
              className="mt-4 relative"
            >
              <AnimatePresence>
                {enemyDamage.map(d => (
                  <div key={d.id} className="absolute inset-0 flex items-center justify-center pointer-events-none z-50">
                    <FloatingText id={d.id} text={`-${d.val}`} color={d.color || "text-yellow-400"} onComplete={() => setEnemyDamage(prev => prev.filter(x => x.id !== d.id))} />
                  </div>
                ))}
              </AnimatePresence>
              <motion.div 
                animate={animState === 'idle' ? { y: [-5, 5, -5] } : {}}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className={`w-28 h-28 md:w-40 md:h-40 bg-black/90 border-4 border-red-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(239,68,68,0.6)] ${nodeType === 'boss' ? 'scale-125 border-yellow-500' : ''}`}
              >
                <EnemyIcon className={`w-14 h-14 md:w-20 md:h-20 ${currentEnemy.color}`} />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Action / Question Area */}
        <PixelCard variant={theme} className="w-full mt-4 md:mt-8 min-h-[220px] shadow-2xl flex flex-col justify-center bg-black/90">
          {phase === 'menu' && (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col h-full justify-center gap-4">
              <h3 className="text-xl md:text-2xl text-center text-white font-bold pixel-text-shadow mb-2">O que você fará?</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 px-2 md:px-8">
                <PixelButton variant={theme} onClick={() => handleActionSelect('attack')} className="flex flex-col items-center py-3">
                  <Swords className="w-6 h-6 mb-1" />
                  <span className="text-sm md:text-lg">Atacar</span>
                  <span className="text-[10px] md:text-xs text-gray-300 mt-1">Ganha 1 MP</span>
                </PixelButton>
                
                <PixelButton variant={theme} onClick={() => handleActionSelect('special')} className={`flex flex-col items-center py-3 ${playerState.mp < 1 ? 'opacity-50 grayscale' : ''}`}>
                  <Sparkles className="w-6 h-6 mb-1 text-purple-300" />
                  <span className="text-sm md:text-lg">Especial</span>
                  <span className="text-[10px] md:text-xs text-gray-300 mt-1">Custo: 1 MP | Dano Alto</span>
                </PixelButton>
                
                <PixelButton variant={theme} onClick={() => handleActionSelect('heal')} className={`flex flex-col items-center py-3 ${playerState.potions < 1 ? 'opacity-50 grayscale' : ''}`}>
                  <FlaskConical className="w-6 h-6 mb-1 text-green-300" />
                  <span className="text-sm md:text-lg">Poção ({playerState.potions})</span>
                  <span className="text-[10px] md:text-xs text-gray-300 mt-1">Cura ~50% HP</span>
                </PixelButton>
                
                <PixelButton variant="danger" onClick={() => {}} className="flex flex-col items-center py-3 opacity-50 cursor-not-allowed">
                  <ShieldAlert className="w-6 h-6 mb-1" />
                  <span className="text-sm md:text-lg">Fugir</span>
                  <span className="text-[10px] md:text-xs text-gray-300 mt-1">Bloqueado em Luta</span>
                </PixelButton>
              </div>
            </motion.div>
          )}

          {phase === 'question' && question && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col h-full items-center justify-center w-full">
              <div className="w-full flex justify-between items-center mb-2 px-4">
                <span className="text-sm md:text-base text-gray-400 font-bold uppercase tracking-widest">{selectedAction === 'special' ? 'Desafio Mágico (Mais Difícil)' : selectedAction === 'heal' ? 'Desafio de Cura' : 'Desafio de Ataque'}</span>
                <button onClick={() => setPhase('menu')} className="text-gray-400 hover:text-white underline text-sm">Cancelar</button>
              </div>
              <p className="text-lg md:text-2xl mb-4 md:mb-6 text-white text-center px-2 md:px-8">
                {question.text}
              </p>
              
              <form onSubmit={handleGuess} className="flex flex-col items-center gap-4 w-full">
                <div className="flex flex-row items-center justify-center gap-2 md:gap-4 flex-wrap">
                  <input
                    type="number"
                    value={guess}
                    onChange={(e) => setGuess(e.target.value)}
                    className="bg-black/70 border-4 text-white text-2xl md:text-4xl p-2 md:p-3 w-28 md:w-40 text-center focus:outline-none font-bold border-white focus:border-yellow-400"
                    placeholder="?"
                    autoFocus
                  />
                  <PixelButton type="submit" variant={theme} className="text-lg md:text-xl py-2 md:py-3 px-6">
                    Confirmar
                  </PixelButton>
                </div>
              </form>
            </motion.div>
          )}

          {phase === 'animating' && (
            <div className="flex flex-col h-full items-center justify-center">
               <p className="text-2xl text-gray-400 animate-pulse font-bold">Processando...</p>
            </div>
          )}
        </PixelCard>
      </div>

      {showRogerio && question && (
        <ProfessorRogerio 
          theme={theme} 
          explanation={playerState.hp <= 0 ? `${question.explanation} Você perdeu toda a sua energia! A expedição falhou.` : question.explanation} 
          onTryAgain={handleRogerioClose} 
        />
      )}
    </div>
  );
};
