export type AvatarClass = 'pirate' | 'medieval' | 'cyberpunk';
export type AvatarGender = 'male' | 'female';
export type AvatarSkin = 'light' | 'medium' | 'dark';

export interface PlayerAvatar {
  id: string;
  class: AvatarClass;
  gender: AvatarGender;
  skin: AvatarSkin;
  color: string;
  bgColor: string;
  borderColor: string;
  shadow: string;
}

export const AVATAR_COLORS = [
  { id: 'blue', name: 'Azul', text: 'text-blue-400', bg: 'bg-blue-900/80', border: 'border-blue-400', shadow: 'shadow-[0_0_20px_rgba(59,130,246,0.6)]' },
  { id: 'red', name: 'Vermelho', text: 'text-red-400', bg: 'bg-red-900/80', border: 'border-red-400', shadow: 'shadow-[0_0_20px_rgba(239,68,68,0.6)]' },
  { id: 'green', name: 'Verde', text: 'text-green-400', bg: 'bg-green-900/80', border: 'border-green-400', shadow: 'shadow-[0_0_20px_rgba(74,222,128,0.6)]' },
  { id: 'purple', name: 'Roxo', text: 'text-purple-400', bg: 'bg-purple-900/80', border: 'border-purple-400', shadow: 'shadow-[0_0_20px_rgba(168,85,247,0.6)]' },
  { id: 'yellow', name: 'Amarelo', text: 'text-yellow-400', bg: 'bg-yellow-900/80', border: 'border-yellow-400', shadow: 'shadow-[0_0_20px_rgba(250,204,21,0.6)]' },
  { id: 'pink', name: 'Rosa', text: 'text-pink-400', bg: 'bg-pink-900/80', border: 'border-pink-400', shadow: 'shadow-[0_0_20px_rgba(236,72,153,0.6)]' },
];

export const DEFAULT_AVATAR: PlayerAvatar = {
  id: 'medieval_male_medium',
  class: 'medieval',
  gender: 'male',
  skin: 'medium',
  color: AVATAR_COLORS[0].text,
  bgColor: AVATAR_COLORS[0].bg,
  borderColor: AVATAR_COLORS[0].border,
  shadow: AVATAR_COLORS[0].shadow,
};
