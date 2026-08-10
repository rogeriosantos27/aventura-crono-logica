import React, { useState } from 'react';
import { MainMenu } from './components/MainMenu';
import { RPGGame } from './components/RPGGame';
import { AvatarCustomizer } from './components/AvatarCustomizer';
import { PlayerAvatar, DEFAULT_AVATAR } from './types';

export type Screen = 'menu' | 'pirate' | 'medieval' | 'cyberpunk' | 'avatar';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('menu');
  const [age, setAge] = useState<number>(10);
  const [avatar, setAvatar] = useState<PlayerAvatar>(DEFAULT_AVATAR);

  const handleBackToMenu = () => setCurrentScreen('menu');

  return (
    <div className="w-full min-h-screen overflow-x-hidden selection:bg-fuchsia-500 selection:text-white bg-black">
      {currentScreen === 'menu' && (
        <MainMenu 
          onSelectEra={setCurrentScreen} 
          age={age} 
          setAge={setAge} 
          onCustomizeAvatar={() => setCurrentScreen('avatar')}
          avatar={avatar}
        />
      )}
      
      {currentScreen === 'avatar' && (
        <div className="min-h-screen w-full flex items-center justify-center p-4 bg-gray-900 bg-opacity-90" style={{ backgroundImage: 'radial-gradient(circle at center, #2a2a35 0%, #000 100%)' }}>
          <AvatarCustomizer 
            currentAvatar={avatar} 
            onSave={(newAvatar) => {
              setAvatar(newAvatar);
              setCurrentScreen('menu');
            }} 
            onCancel={() => setCurrentScreen('menu')} 
          />
        </div>
      )}

      {(currentScreen === 'pirate' || currentScreen === 'medieval' || currentScreen === 'cyberpunk') && (
        <RPGGame theme={currentScreen} age={age} avatar={avatar} onBack={handleBackToMenu} />
      )}
    </div>
  );
}
