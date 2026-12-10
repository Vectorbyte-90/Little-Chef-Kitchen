import React from 'react';
import { Volume2, VolumeX, Star } from 'lucide-react';
import type { RecipeId } from '../types/game';
import { ChefHatIcon } from './SvgFoodIcons';
import { sound } from '../utils/sound';

interface HomeMenuProps {
  onSelectRecipe: (recipe: RecipeId) => void;
  muted: boolean;
  onToggleMute: () => void;
}

const RECIPES: Array<{
  id: RecipeId;
  title: string;
  featured?: boolean;
  cardBg: string;
  accentRing: string;
}> = [
  {
    id: 'pizza',
    title: 'Pizza',
    featured: true,
    cardBg: 'bg-gradient-to-b from-[#FFF1F0] to-[#FFD8D4]',
    accentRing: 'ring-4 ring-amber-400',
  },
  {
    id: 'cake',
    title: 'Cake',
    cardBg: 'bg-gradient-to-b from-[#FFF0F7] to-[#FFD4EA]',
    accentRing: '',
  },
  {
    id: 'sundae',
    title: 'Ice Cream',
    cardBg: 'bg-gradient-to-b from-[#EFFCF8] to-[#C8F5E8]',
    accentRing: '',
  },
  {
    id: 'smoothie',
    title: 'Smoothie',
    cardBg: 'bg-gradient-to-b from-[#FFFBEB] to-[#FDE68A]',
    accentRing: '',
  },
];

const RecipeCardArt: React.FC<{ id: RecipeId }> = ({ id }) => {
  switch (id) {
    case 'pizza':
      return (
        <svg viewBox="0 0 140 140" className="w-28 h-28 sm:w-36 sm:h-36 drop-shadow-md" fill="none">
          <circle cx="70" cy="72" r="56" fill="#E8A44C" stroke="#4A2C1D" strokeWidth="4.5" />
          <circle cx="70" cy="72" r="45" fill="#E53935" />
          <circle cx="70" cy="72" r="41" fill="#FFD54F" opacity="0.92" />
          {/* Pepperonis */}
          <circle cx="52" cy="56" r="9.5" fill="#D32F2F" stroke="#4A2C1D" strokeWidth="2.5" />
          <circle cx="88" cy="58" r="9.5" fill="#D32F2F" stroke="#4A2C1D" strokeWidth="2.5" />
          <circle cx="68" cy="88" r="9.5" fill="#D32F2F" stroke="#4A2C1D" strokeWidth="2.5" />
          {/* Olives & green pepper */}
          <circle cx="74" cy="46" r="5.5" fill="#2D2926" />
          <circle cx="74" cy="46" r="2" fill="#FFD54F" />
          <circle cx="46" cy="82" r="5.5" fill="#2D2926" />
          <circle cx="46" cy="82" r="2" fill="#FFD54F" />
          <path d="M84 82C89 76 96 78 96 86" stroke="#22C55E" strokeWidth="5.5" strokeLinecap="round" />
        </svg>
      );
    case 'cake':
      return (
        <svg viewBox="0 0 140 140" className="w-28 h-28 sm:w-36 sm:h-36 drop-shadow-md" fill="none">
          <ellipse cx="70" cy="112" rx="52" ry="13" fill="#FFFFFF" stroke="#4A2C1D" strokeWidth="4" />
          <path
            d="M32 62V102C32 112 108 112 108 102V62H32Z"
            fill="#FCD34D"
            stroke="#4A2C1D"
            strokeWidth="4"
          />
          <ellipse cx="70" cy="62" rx="38" ry="15" fill="#FF70A6" stroke="#4A2C1D" strokeWidth="4" />
          <path
            d="M32 62C32 74 42 80 48 76C54 72 58 84 68 82C78 80 82 70 90 74C98 78 108 72 108 62"
            fill="#FF70A6"
            stroke="#4A2C1D"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Candle */}
          <rect x="66" y="32" width="8" height="22" rx="3" fill="#38BDF8" stroke="#4A2C1D" strokeWidth="2.5" />
          <path d="M70 16C70 16 76 22 76 26C76 29 73.3 31 70 31C66.7 31 64 29 64 26C64 22 70 16 70 16Z" fill="#FBBF24" stroke="#4A2C1D" strokeWidth="2" />
          {/* Strawberries */}
          <circle cx="48" cy="56" r="7" fill="#F43F5E" stroke="#4A2C1D" strokeWidth="2.5" />
          <circle cx="92" cy="56" r="7" fill="#F43F5E" stroke="#4A2C1D" strokeWidth="2.5" />
        </svg>
      );
    case 'sundae':
      return (
        <svg viewBox="0 0 140 140" className="w-28 h-28 sm:w-36 sm:h-36 drop-shadow-md" fill="none">
          <path d="M46 74H94L70 124L46 74Z" fill="#EAB308" stroke="#4A2C1D" strokeWidth="4" strokeLinejoin="round" />
          <path d="M55 86L79 102M85 86L61 102" stroke="#A16207" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="70" cy="64" r="24" fill="#FF85A1" stroke="#4A2C1D" strokeWidth="4" />
          <circle cx="70" cy="40" r="21" fill="#6EE7B7" stroke="#4A2C1D" strokeWidth="4" />
          <path d="M52 34C60 22 80 22 88 34C88 42 82 44 76 38C70 33 64 46 58 40C53 36 52 34 52 34Z" fill="#5C3317" />
          <circle cx="70" cy="18" r="8" fill="#E11D48" stroke="#4A2C1D" strokeWidth="2.5" />
          <path d="M70 10C72 5 77 3 82 3" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'smoothie':
      return (
        <svg viewBox="0 0 140 140" className="w-28 h-28 sm:w-36 sm:h-36 drop-shadow-md" fill="none">
          {/* Striped straw */}
          <path d="M78 96L88 22L106 16" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M78 96L88 22L106 16" stroke="#EF4444" strokeWidth="8" strokeDasharray="6 6" strokeLinejoin="round" />
          {/* Cup */}
          <path d="M44 42H96L88 116C87 121 82 124 77 124H63C58 124 53 121 52 116L44 42Z" fill="#FF758F" stroke="#4A2C1D" strokeWidth="4" strokeLinejoin="round" />
          <path d="M46 56H94" stroke="#FFFFFF" strokeWidth="4" opacity="0.45" />
          <ellipse cx="70" cy="42" rx="26" ry="6" fill="#F0F9FF" fillOpacity="0.65" stroke="#4A2C1D" strokeWidth="3.5" />
          <circle cx="62" cy="78" r="3.5" fill="#FFFFFF" opacity="0.5" />
          <circle cx="78" cy="94" r="4.5" fill="#FFFFFF" opacity="0.45" />
        </svg>
      );
  }
};

export const HomeMenu: React.FC<HomeMenuProps> = ({
  onSelectRecipe,
  muted,
  onToggleMute,
}) => {
  return (
    <div className="relative flex flex-col w-full h-[100dvh] overflow-hidden wood-table-bg touch-none select-none">
      {/* Top Header */}
      <header className="flex items-center justify-between px-4 pt-3 pb-2 sm:px-8 sm:pt-5 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-amber-300 border-4 border-[#4A2C1D] shadow-[0_4px_0_#4A2C1D] flex items-center justify-center">
            <ChefHatIcon className="w-8 h-8 sm:w-10 sm:h-10" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#4A2C1D] tracking-tight">
            Little Chef
          </h1>
        </div>

        <button
          type="button"
          aria-label={muted ? 'Unmute sounds' : 'Mute sounds'}
          onClick={() => {
            sound.unlock();
            onToggleMute();
          }}
          className="w-14 h-14 rounded-2xl bg-white border-4 border-[#4A2C1D] shadow-[0_4px_0_#4A2C1D] active:translate-y-1 active:shadow-none flex items-center justify-center text-[#4A2C1D] transition-transform"
        >
          {muted ? <VolumeX className="w-7 h-7 text-rose-500" /> : <Volume2 className="w-7 h-7 text-emerald-600" />}
        </button>
      </header>

      {/* Main 2x2 Recipe Cards Grid */}
      <main className="flex-1 flex items-center justify-center px-4 py-2 sm:px-8 sm:py-4 min-h-0">
        <div className="grid grid-cols-2 gap-3.5 sm:gap-6 w-full max-w-md lg:max-w-3xl h-full max-h-[600px]">
          {RECIPES.map((recipe, index) => (
            <button
              key={recipe.id}
              type="button"
              onClick={() => {
                sound.unlock();
                sound.playPop(1 + index * 0.08);
                onSelectRecipe(recipe.id);
              }}
              className={`relative flex flex-col items-center justify-center rounded-[28px] border-4 border-[#4A2C1D] shadow-[0_7px_0_#4A2C1D] active:translate-y-1.5 active:shadow-[0_2px_0_#4A2C1D] transition-transform p-3 sm:p-5 ${recipe.cardBg} ${recipe.accentRing}`}
            >
              {recipe.featured && (
                <div
                  aria-label="Featured"
                  className="absolute -top-3 -right-2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-amber-300 border-3 border-[#4A2C1D] flex items-center justify-center shadow-md animate-gentle-bob"
                >
                  <Star className="w-6 h-6 text-[#4A2C1D] fill-amber-500" />
                </div>
              )}

              <div className="animate-gentle-bob" style={{ animationDelay: `${index * 0.22}s` }}>
                <RecipeCardArt id={recipe.id} />
              </div>

              <span className="mt-1 sm:mt-2 text-xl sm:text-2xl font-bold text-[#4A2C1D] tracking-tight">
                {recipe.title}
              </span>
            </button>
          ))}
        </div>
      </main>

      {/* Decorative wooden counter lip at bottom */}
      <div className="h-5 sm:h-7 w-full wood-plank border-t-4 border-[#4A2C1D] shrink-0" />
    </div>
  );
};
