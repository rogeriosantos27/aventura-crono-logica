import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PixelButton, PixelCard } from './UI';
import { PlayerAvatar } from '../types';
import { AVATAR_IMAGES } from '../utils/avatars';
import { Trophy, HelpCircle, Star, Target, Calculator, Divide, Plus, Minus, X } from 'lucide-react';
import pirateBg from '../assets/images/pirate_sunset_1786357808221.jpg';
import medievalBg from '../assets/images/medieval_castle_1786357825318.jpg';
import cyberpunkBg from '../assets/images/cyberpunk_city_1786357840498.jpg';

interface MainMenuProps {
  onSelectEra: (era: 'pirate' | 'medieval' | 'cyberpunk') => void;
  age: number;
  setAge: (age: number) => void;
  onCustomizeAvatar: () => void;
  avatar: PlayerAvatar;
}

const WELCOME_MESSAGES = [
  "Bem-vindo, Viajante do Tempo! Prepare-se para testar sua mente.",
  "Os Piratas escondem tesouros em problemas de adição. Você está pronto?",
  "Os Cavaleiros valorizam a honra e a multiplicação exata. Prove seu valor!",
  "No futuro Cyberpunk, apenas os mais lógicos sobrevivem aos desafios matemáticos."
];

// Component for floating math symbols
const FloatingSymbols = () => {
  const symbols = ['+', '-', '×', '÷', '=', '%', '>', '<', 'π'];
  return (
    <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
      {symbols.map((symbol, i) => (
        <motion.div
          key={i}
          initial={{ 
            opacity: 0, 
            y: Math.random() * 100 + 100,
            x: Math.random() * window.innerWidth 
          }}
          animate={{ 
            opacity: [0, 0.4, 0.4, 0],
            y: -200,
            x: `calc(${Math.random() * 100}vw - 50px)`,
            rotate: Math.random() * 360
          }}
          transition={{
            duration: Math.random() * 15 + 15,
            repeat: Infinity,
            delay: Math.random() * 10,
            ease: "linear"
          }}
          className="absolute text-yellow-500/30 text-6xl font-black pixel-text-shadow"
          style={{
            left: `${Math.random() * 100}%`,
            bottom: '-10%'
          }}
        >
          {symbol}
        </motion.div>
      ))}
    </div>
  );
};

const AnimatedBackground = () => {
  const bgs = [pirateBg, medievalBg, cyberpunkBg];
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex(prev => (prev + 1) % bgs.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const floatingCharacters = [
    { img: AVATAR_IMAGES.pirate.male.medium, top: '15%', left: '5%', color: 'border-blue-500', shadow: 'shadow-blue-500/50', delay: 0 },
    { img: AVATAR_IMAGES.medieval.female.medium, top: '25%', right: '5%', color: 'border-red-500', shadow: 'shadow-red-500/50', delay: 1 },
    { img: AVATAR_IMAGES.cyberpunk.male.dark, top: '65%', left: '8%', color: 'border-purple-500', shadow: 'shadow-purple-500/50', delay: 2 },
    { img: AVATAR_IMAGES.pirate.female.light, top: '10%', right: '20%', color: 'border-blue-400', shadow: 'shadow-blue-400/50', delay: 3 },
    { img: AVATAR_IMAGES.medieval.male.light, top: '75%', right: '10%', color: 'border-red-400', shadow: 'shadow-red-400/50', delay: 4 },
    { img: AVATAR_IMAGES.cyberpunk.female.light, top: '80%', left: '20%', color: 'border-pink-500', shadow: 'shadow-pink-500/50', delay: 5 },
  ];

  return (
    <div className="absolute inset-0 z-0 bg-black overflow-hidden pointer-events-none">
      <AnimatePresence>
        <motion.img
          key={bgIndex}
          src={bgs[bgIndex]}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 0.4, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2 }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900/40 via-gray-900/80 to-black/90" />
      
      {/* Floating characters */}
      <div className="hidden md:block">
        {floatingCharacters.map((char, i) => (
          <motion.div
            key={i}
            initial={{ y: 0 }}
            animate={{ y: [-15, 15, -15] }}
            transition={{ duration: 6, delay: char.delay, repeat: Infinity, ease: "easeInOut" }}
            className={`absolute w-24 h-24 xl:w-32 xl:h-32 rounded-full border-4 ${char.color} shadow-[0_0_30px_rgba(0,0,0,0.8)] overflow-hidden opacity-60`}
            style={{ top: char.top, left: char.left, right: char.right }}
          >
            <div className={`absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] z-10 pointer-events-none`} />
            <img src={char.img} alt="Character" className="w-full h-full object-cover" style={{ imageRendering: 'pixelated' }} />
          </motion.div>
        ))}
      </div>
      
      {/* Ambient glowing orbs */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600 rounded-full mix-blend-screen filter blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600 rounded-full mix-blend-screen filter blur-[150px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
    </div>
  );
};

export const MainMenu: React.FC<MainMenuProps> = ({ onSelectEra, age, setAge, onCustomizeAvatar, avatar }) => {
  const [showAgeSelect, setShowAgeSelect] = useState(false);
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [selectedEra, setSelectedEra] = useState<'pirate' | 'medieval' | 'cyberpunk' | null>(null);
  const [dialogText, setDialogText] = useState(WELCOME_MESSAGES[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setDialogText(prev => {
        const currentIndex = WELCOME_MESSAGES.indexOf(prev);
        const nextIndex = (currentIndex + 1) % WELCOME_MESSAGES.length;
        return WELCOME_MESSAGES[nextIndex];
      });
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleStart = () => {
    if (selectedEra) {
      onSelectEra(selectedEra);
    }
  };

  const currentImage = AVATAR_IMAGES[avatar.class][avatar.gender][avatar.skin];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 md:p-8 bg-black overflow-hidden relative">
      
      <AnimatedBackground />
      <FloatingSymbols />

      <div className="z-10 w-full max-w-6xl flex flex-col items-center">
        
        {/* Title */}
        <motion.div 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, type: 'spring' }}
          className="mb-8 md:mb-12 text-center"
        >
          <div className="relative inline-block mt-4">
            <h1 className="text-5xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-yellow-300 to-yellow-600 pixel-text-shadow tracking-widest mb-2 filter drop-shadow-[0_5px_5px_rgba(0,0,0,0.8)] uppercase">
              Desafio
            </h1>
            <h1 className="text-4xl md:text-7xl font-bold text-white pixel-text-shadow tracking-wider -mt-4 filter drop-shadow-[0_5px_5px_rgba(0,0,0,0.8)] uppercase">
              Matemático
            </h1>
            <div className="absolute -top-6 -right-10 text-yellow-400 animate-bounce">
              <Star size={48} fill="currentColor" />
            </div>
          </div>
          <p className="text-yellow-100 text-lg md:text-2xl mt-4 font-mono uppercase tracking-[0.2em] opacity-90 drop-shadow-lg">Uma Aventura no Tempo</p>
        </motion.div>

        {/* Dialog Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-black/80 border-2 border-yellow-600/50 rounded-xl p-5 mb-10 max-w-2xl text-center relative shadow-[0_0_30px_rgba(202,138,4,0.15)]"
        >
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-600/20 border border-yellow-600/50 px-4 py-1 text-xs font-bold text-yellow-500 uppercase tracking-widest rounded-full backdrop-blur-sm shadow-lg shadow-yellow-500/20">
            Mensagem do Sistema
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={dialogText}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.5 }}
              className="text-white text-lg md:text-xl font-medium mt-2 pixel-text-shadow"
            >
              "{dialogText}"
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* Action Bar (How to play, Avatar) */}
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6 mb-12 px-4 relative z-20">
          
          <button 
            onClick={() => setShowHowToPlay(true)}
            className="flex items-center gap-4 px-6 py-4 bg-blue-900/40 hover:bg-blue-800/60 border-2 border-blue-500/50 rounded-xl transition-all group shadow-[0_0_20px_rgba(59,130,246,0.15)] backdrop-blur-sm relative"
          >
            <div className="bg-blue-500/20 p-2 rounded-lg group-hover:bg-blue-500/40 transition-colors">
              <HelpCircle className="text-blue-400 group-hover:text-blue-300 group-hover:scale-110 transition-transform" size={28} />
            </div>
            <div className="text-left">
              <p className="text-blue-100 font-bold uppercase tracking-wider text-sm drop-shadow-md">Manual do Herói</p>
              <p className="text-blue-300/70 text-xs">Como jogar</p>
            </div>
          </button>

          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-4 bg-black/60 p-3 pr-8 rounded-full border-2 border-gray-600 shadow-[0_0_20px_rgba(255,255,255,0.05)] hover:border-yellow-500/50 hover:shadow-[0_0_20px_rgba(202,138,4,0.15)] transition-all cursor-pointer group backdrop-blur-sm relative"
            onClick={onCustomizeAvatar}
          >
            <div className={`w-16 h-16 rounded-full border-2 overflow-hidden flex items-center justify-center ${avatar.bgColor} ${avatar.borderColor} shadow-[0_0_15px_rgba(255,255,255,0.2)] group-hover:scale-110 transition-transform duration-300`}>
              <img src={currentImage} alt="Seu Avatar" className="w-full h-full object-cover" style={{ imageRendering: 'pixelated' }} />
            </div>
            <div className="text-left">
              <p className="text-white font-bold text-lg pixel-text-shadow leading-tight group-hover:text-yellow-100 transition-colors">Seu Totem</p>
              <p className="text-gray-400 text-xs mb-1 capitalize">Nv. 1 • {avatar.class}</p>
              <span className="text-yellow-400 text-xs uppercase font-bold tracking-wider group-hover:text-yellow-300 drop-shadow-md">
                [ Editar ]
              </span>
            </div>
          </motion.div>

        </div>

        {showHowToPlay && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <PixelCard variant="cyberpunk" title="Manual do Herói" className="max-w-2xl w-full">
              <div className="p-6 text-left space-y-6">
                <div className="flex items-start gap-4">
                  <Target className="text-yellow-400 flex-shrink-0" size={32} />
                  <div>
                    <h4 className="text-white font-bold text-xl mb-2">Objetivo</h4>
                    <p className="text-gray-300">Viaje no tempo derrotando inimigos. Cada acerto causa dano ao monstro, cada erro causa dano a você!</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Star className="text-blue-400 flex-shrink-0" size={32} />
                  <div>
                    <h4 className="text-white font-bold text-xl mb-2">As Eras</h4>
                    <ul className="text-gray-300 space-y-2 list-disc list-inside">
                      <li><strong className="text-white">Piratas:</strong> Foco em Adição e Subtração.</li>
                      <li><strong className="text-white">Medieval:</strong> Foco em Multiplicação e Divisão.</li>
                      <li><strong className="text-white">Cyberpunk:</strong> Frações e Lógica Avançada.</li>
                    </ul>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Trophy className="text-green-400 flex-shrink-0" size={32} />
                  <div>
                    <h4 className="text-white font-bold text-xl mb-2">Vitória</h4>
                    <p className="text-gray-300">Sobreviva às 10 ondas de inimigos para conquistar o artefato do tempo de cada era.</p>
                  </div>
                </div>
                <div className="flex justify-center mt-8 pt-6 border-t-2 border-gray-700">
                  <PixelButton variant="cyberpunk" onClick={() => setShowHowToPlay(false)}>Entendi!</PixelButton>
                </div>
              </div>
            </PixelCard>
          </motion.div>
        )}

        {!showAgeSelect ? (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 w-full relative z-20"
          >
            {/* Pirate Card */}
            <div 
              className="relative rounded-2xl overflow-hidden group cursor-pointer border-4 border-gray-800 hover:border-yellow-500 hover:scale-105 transition-all duration-300 shadow-xl"
              onClick={() => { setSelectedEra('pirate'); setShowAgeSelect(true); }}
            >
              <div className="absolute inset-0">
                <img src={pirateBg} alt="Pirate Background" className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
              </div>
              <div className="relative z-10 p-6 flex flex-col h-full min-h-[300px]">
                <div className="bg-black/60 border-2 border-blue-900/50 text-blue-300 px-3 py-1 rounded-full text-xs font-bold self-start mb-4 uppercase tracking-wider backdrop-blur-sm flex items-center gap-2">
                  <Plus size={14} /> <Minus size={14} /> Adição & Subtração
                </div>
                <h3 className="text-3xl font-bold text-white pixel-text-shadow mb-2">Piratas</h3>
                <p className="text-gray-300 mb-6 flex-grow drop-shadow-md">Navegue pelos sete mares e enfrente monstros marinhos em batalhas épicas.</p>
                <div className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-black uppercase tracking-widest py-3 text-center rounded border-2 border-yellow-700 shadow-[0_4px_0_rgba(161,98,7,1)] active:translate-y-1 active:shadow-none transition-all">
                  Jogar
                </div>
              </div>
            </div>
            
            {/* Medieval Card */}
            <div 
              className="relative rounded-2xl overflow-hidden group cursor-pointer border-4 border-gray-800 hover:border-yellow-500 hover:scale-105 transition-all duration-300 shadow-xl"
              onClick={() => { setSelectedEra('medieval'); setShowAgeSelect(true); }}
            >
              <div className="absolute inset-0">
                <img src={medievalBg} alt="Medieval Background" className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
              </div>
              <div className="relative z-10 p-6 flex flex-col h-full min-h-[300px]">
                <div className="bg-black/60 border-2 border-red-900/50 text-red-300 px-3 py-1 rounded-full text-xs font-bold self-start mb-4 uppercase tracking-wider backdrop-blur-sm flex items-center gap-2">
                  <X size={14} /> <Divide size={14} /> Multiplicação
                </div>
                <h3 className="text-3xl font-bold text-white pixel-text-shadow mb-2">Medieval</h3>
                <p className="text-gray-300 mb-6 flex-grow drop-shadow-md">Defenda o castelo de dragões e goblins usando o poder da lógica medieval.</p>
                <div className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-black uppercase tracking-widest py-3 text-center rounded border-2 border-yellow-700 shadow-[0_4px_0_rgba(161,98,7,1)] active:translate-y-1 active:shadow-none transition-all">
                  Jogar
                </div>
              </div>
            </div>
            
            {/* Cyberpunk Card */}
            <div 
              className="relative rounded-2xl overflow-hidden group cursor-pointer border-4 border-gray-800 hover:border-yellow-500 hover:scale-105 transition-all duration-300 shadow-xl"
              onClick={() => { setSelectedEra('cyberpunk'); setShowAgeSelect(true); }}
            >
              <div className="absolute inset-0">
                <img src={cyberpunkBg} alt="Cyberpunk Background" className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
              </div>
              <div className="relative z-10 p-6 flex flex-col h-full min-h-[300px]">
                <div className="bg-black/60 border-2 border-pink-900/50 text-pink-300 px-3 py-1 rounded-full text-xs font-bold self-start mb-4 uppercase tracking-wider backdrop-blur-sm flex items-center gap-2">
                  <Calculator size={14} /> Lógica Avançada
                </div>
                <h3 className="text-3xl font-bold text-white pixel-text-shadow mb-2">Cyberpunk</h3>
                <p className="text-gray-300 mb-6 flex-grow drop-shadow-md">Sobreviva na metrópole de neon hackeando sistemas com frações avançadas.</p>
                <div className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-black uppercase tracking-widest py-3 text-center rounded border-2 border-yellow-700 shadow-[0_4px_0_rgba(161,98,7,1)] active:translate-y-1 active:shadow-none transition-all">
                  Jogar
                </div>
              </div>
            </div>
            
          </motion.div>
        ) : (
          <AnimatePresence>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-lg relative z-20"
            >
              <div className={`relative rounded-2xl overflow-hidden border-4 p-8 shadow-2xl ${
                selectedEra === 'pirate' ? 'border-blue-900 shadow-[0_0_30px_rgba(30,58,138,0.3)]' : 
                selectedEra === 'medieval' ? 'border-red-900 shadow-[0_0_30px_rgba(127,29,29,0.3)]' : 
                'border-purple-900 shadow-[0_0_30px_rgba(88,28,135,0.3)]'
              }`}>
                {/* Dynamic Background based on selected era */}
                <div className="absolute inset-0 z-0">
                  <img 
                    src={selectedEra === 'pirate' ? pirateBg : selectedEra === 'medieval' ? medievalBg : cyberpunkBg} 
                    alt="Background" 
                    className="w-full h-full object-cover opacity-30" 
                  />
                  <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
                </div>

                <div className="relative z-10 flex flex-col items-center">
                  <div className="bg-black/60 border border-gray-600 px-4 py-1 rounded-full text-sm text-gray-300 uppercase tracking-widest mb-6">
                    Preparação: <span className="font-bold text-white capitalize">{selectedEra === 'medieval' ? 'Reino Medieval' : selectedEra === 'pirate' ? 'Era dos Piratas' : 'Futuro Cyberpunk'}</span>
                  </div>
                  
                  <h3 className="text-white text-3xl font-bold mb-8 text-center pixel-text-shadow">Quantos anos você tem?</h3>
                  
                  <div className="flex items-center gap-6 mb-8 bg-black/60 p-6 rounded-2xl border-2 border-gray-700 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
                    <button 
                      onClick={() => setAge(Math.max(5, age - 1))}
                      className="bg-gray-800 text-white w-14 h-14 rounded-full text-3xl font-bold hover:bg-gray-700 hover:scale-110 active:scale-95 transition-all border-2 border-gray-600 flex items-center justify-center shadow-lg"
                    >
                      -
                    </button>
                    <div className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-yellow-300 to-yellow-600 pixel-text-shadow w-24 text-center filter drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
                      {age}
                    </div>
                    <button 
                      onClick={() => setAge(Math.min(15, age + 1))}
                      className="bg-gray-800 text-white w-14 h-14 rounded-full text-3xl font-bold hover:bg-gray-700 hover:scale-110 active:scale-95 transition-all border-2 border-gray-600 flex items-center justify-center shadow-lg"
                    >
                      +
                    </button>
                  </div>
                  
                  <p className="text-gray-300 text-sm text-center mb-8 bg-blue-900/30 p-4 rounded-xl border border-blue-500/30 backdrop-blur-md">
                    A dificuldade das missões matemáticas será ajustada automaticamente para o nível ideal da sua idade.
                  </p>
                  
                  <div className="flex gap-4 w-full">
                    <PixelButton variant="medieval" onClick={() => setShowAgeSelect(false)} className="flex-1 py-4 text-lg">
                      Voltar
                    </PixelButton>
                    <PixelButton variant={selectedEra || 'cyberpunk'} onClick={handleStart} className="flex-1 py-4 text-xl">
                      INICIAR AVENTURA
                    </PixelButton>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
};
