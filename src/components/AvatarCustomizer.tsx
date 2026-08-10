import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PixelButton, PixelCard } from './UI';
import { AvatarClass, AvatarGender, AvatarSkin, PlayerAvatar, AVATAR_COLORS } from '../types';
import { AVATAR_IMAGES } from '../utils/avatars';

interface AvatarCustomizerProps {
  currentAvatar: PlayerAvatar;
  onSave: (avatar: PlayerAvatar) => void;
  onCancel: () => void;
}

const CLASSES: { id: AvatarClass; label: string }[] = [
  { id: 'pirate', label: 'Pirata' },
  { id: 'medieval', label: 'Cavaleiro' },
  { id: 'cyberpunk', label: 'Ciborgue' },
];

const GENDERS: { id: AvatarGender; label: string }[] = [
  { id: 'female', label: 'Feminino' },
  { id: 'male', label: 'Masculino' },
];

const SKINS: { id: AvatarSkin; label: string; bg: string }[] = [
  { id: 'light', label: 'Claro', bg: 'bg-[#fcd3b6]' },
  { id: 'medium', label: 'Médio', bg: 'bg-[#b67451]' },
  { id: 'dark', label: 'Escuro', bg: 'bg-[#4a2e1b]' },
];

export const AvatarCustomizer: React.FC<AvatarCustomizerProps> = ({ currentAvatar, onSave, onCancel }) => {
  const [selectedClass, setSelectedClass] = useState<AvatarClass>(currentAvatar.class);
  const [selectedGender, setSelectedGender] = useState<AvatarGender>(currentAvatar.gender);
  const [selectedSkin, setSelectedSkin] = useState<AvatarSkin>(currentAvatar.skin || 'medium');
  const [selectedColor, setSelectedColor] = useState(AVATAR_COLORS.find(c => c.text === currentAvatar.color) || AVATAR_COLORS[0]);

  const currentImage = AVATAR_IMAGES[selectedClass][selectedGender][selectedSkin];

  const handleSave = () => {
    onSave({
      id: `${selectedClass}_${selectedGender}_${selectedSkin}`,
      class: selectedClass,
      gender: selectedGender,
      skin: selectedSkin,
      color: selectedColor.text,
      bgColor: selectedColor.bg,
      borderColor: selectedColor.border,
      shadow: selectedColor.shadow,
    });
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-4xl mx-auto p-4 animate-fade-in">
      <PixelCard variant={selectedClass === 'medieval' ? 'medieval' : selectedClass === 'pirate' ? 'pirate' : 'cyberpunk'} title="Forjar Totem" className="w-full">
        <div className="flex flex-col md:flex-row gap-8 items-stretch p-4">
          
          {/* Preview Panel */}
          <div className="flex flex-col items-center justify-center gap-6 w-full md:w-5/12 bg-black/40 rounded-xl p-6 border-2 border-gray-700 relative overflow-hidden">
            <h3 className="text-white text-xl font-bold pixel-text-shadow z-10">Pré-visualização</h3>
            
            {/* Ambient Background glow based on color */}
            <div className={`absolute inset-0 opacity-20 filter blur-3xl ${selectedColor.bg} z-0 pointer-events-none transition-colors duration-500`} />

            <motion.div 
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className={`relative z-10 w-40 h-40 md:w-56 md:h-56 rounded-full border-4 flex items-center justify-center ${selectedColor.bg} ${selectedColor.border} ${selectedColor.shadow} transition-all duration-300 overflow-hidden`}
            >
              <AnimatePresence mode="wait">
                <motion.img 
                  key={currentImage}
                  src={currentImage} 
                  alt="Avatar"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.2 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full object-cover rendering-pixelated"
                  style={{ imageRendering: 'pixelated' }}
                />
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Controls Panel */}
          <div className="flex flex-col justify-between w-full md:w-7/12 gap-6">
            
            <div className="space-y-4">
              {/* Class Selection */}
              <div>
                <h3 className="text-gray-300 text-xs font-bold uppercase tracking-wider mb-2">1. Classe</h3>
                <div className="grid grid-cols-3 gap-2">
                  {CLASSES.map(cls => (
                    <button
                      key={cls.id}
                      onClick={() => setSelectedClass(cls.id)}
                      className={`py-2 px-1 text-sm rounded font-bold border-2 transition-all ${
                        selectedClass === cls.id 
                          ? 'bg-white text-black border-white shadow-[0_0_10px_rgba(255,255,255,0.5)] scale-105' 
                          : 'bg-black/50 text-gray-400 border-gray-700 hover:border-gray-400 hover:text-white'
                      }`}
                    >
                      {cls.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Gender Selection */}
                <div>
                  <h3 className="text-gray-300 text-xs font-bold uppercase tracking-wider mb-2">2. Gênero</h3>
                  <div className="grid grid-cols-1 gap-2">
                    {GENDERS.map(g => (
                      <button
                        key={g.id}
                        onClick={() => setSelectedGender(g.id)}
                        className={`py-2 px-2 text-sm rounded font-bold border-2 transition-all ${
                          selectedGender === g.id 
                            ? 'bg-gray-700 text-white border-gray-400 shadow-[0_0_8px_rgba(255,255,255,0.2)]' 
                            : 'bg-black/50 text-gray-500 border-gray-800 hover:border-gray-600 hover:text-gray-300'
                        }`}
                      >
                        {g.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Skin Selection */}
                <div>
                  <h3 className="text-gray-300 text-xs font-bold uppercase tracking-wider mb-2">3. Tom de Pele</h3>
                  <div className="grid grid-cols-1 gap-2">
                    {SKINS.map(s => (
                      <button
                        key={s.id}
                        onClick={() => setSelectedSkin(s.id)}
                        className={`py-2 px-2 flex items-center gap-2 text-sm rounded font-bold border-2 transition-all ${
                          selectedSkin === s.id 
                            ? 'bg-gray-700 text-white border-gray-400 shadow-[0_0_8px_rgba(255,255,255,0.2)]' 
                            : 'bg-black/50 text-gray-500 border-gray-800 hover:border-gray-600 hover:text-gray-300'
                        }`}
                      >
                        <div className={`w-4 h-4 rounded-full border border-black ${s.bg}`} />
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Aura / Color Selection */}
              <div>
                <h3 className="text-gray-300 text-xs font-bold uppercase tracking-wider mb-2">4. Aura</h3>
                <div className="grid grid-cols-6 gap-2">
                  {AVATAR_COLORS.map(color => {
                    const isSelected = selectedColor.id === color.id;
                    return (
                      <button
                        key={color.id}
                        onClick={() => setSelectedColor(color)}
                        className={`h-10 rounded border-2 transition-all ${color.bg} ${color.border} ${
                          isSelected 
                            ? 'scale-110 ring-2 ring-white ring-offset-2 ring-offset-black shadow-lg' 
                            : 'opacity-50 hover:opacity-100 hover:scale-105'
                        }`}
                        title={color.name}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-2 pt-4 border-t-2 border-gray-800">
              <PixelButton variant="medieval" onClick={onCancel} className="flex-1 text-sm">Cancelar</PixelButton>
              <PixelButton variant="cyberpunk" onClick={handleSave} className="flex-1 text-sm">Confirmar Totem</PixelButton>
            </div>

          </div>
        </div>
      </PixelCard>
    </div>
  );
};
