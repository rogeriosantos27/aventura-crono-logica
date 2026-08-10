import React from 'react';
import { PixelCard } from './UI';
import { PixelButton } from './UI';
import pirateImg from '../assets/images/rogerio_pirate_1786370824583.jpg';
import medievalImg from '../assets/images/rogerio_medieval_1786370850085.jpg';
import cyberpunkImg from '../assets/images/rogerio_cyberpunk_1786370908086.jpg';

interface ProfessorRogerioProps {
  theme: 'pirate' | 'medieval' | 'cyberpunk';
  explanation: string;
  onTryAgain: () => void;
}

export const ProfessorRogerio: React.FC<ProfessorRogerioProps> = ({ theme, explanation, onTryAgain }) => {
  let imageSrc = pirateImg;
  let title = "Capitão Rogério";
  let greeting = "Arr, marujo! Parece que você se perdeu no mar dos números!";
  
  if (theme === 'medieval') {
    imageSrc = medievalImg;
    title = "Mestre Rogério";
    greeting = "Nobre explorador! Um pequeno erro de cálculo, mas não se desespere!";
  } else if (theme === 'cyberpunk') {
    imageSrc = cyberpunkImg;
    title = "Hacker Rogério";
    greeting = "Erro no sistema, choomba! Deixa eu te mostrar como invadir esse código.";
  }

  return (
    <div className="fixed inset-0 bg-black/90 flex flex-col items-center justify-center p-4 z-50">
      <PixelCard variant={theme} title={title} className="max-w-2xl w-full flex flex-col md:flex-row items-center gap-6 shadow-2xl animate-in zoom-in duration-300">
        <div className="w-40 h-40 md:w-56 md:h-56 shrink-0 border-4 border-white pixel-border overflow-hidden rounded">
          <img src={imageSrc} alt="Professor Rogerio" className="w-full h-full object-cover" />
        </div>
        
        <div className="flex-1 flex flex-col gap-4 text-center md:text-left">
          <p className="text-xl md:text-2xl font-bold text-yellow-300 italic">
            "{greeting}"
          </p>
          <div className="bg-black/60 p-4 border-2 border-white/30 rounded">
            <p className="text-lg md:text-xl text-white">
              {explanation}
            </p>
          </div>
          <div className="mt-4 flex justify-center md:justify-start">
            <PixelButton variant={theme} onClick={onTryAgain} className="text-lg py-2 px-6">
              Tentar Novamente
            </PixelButton>
          </div>
        </div>
      </PixelCard>
    </div>
  );
};
