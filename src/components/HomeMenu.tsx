import React from 'react';
import { Volume2, VolumeX, Star } from 'lucide-react';
import type { RecipeId } from '../types/game';
import { ChefHatIcon } from './SvgFoodIcons';
import { KitchenBackdrop3D } from './KitchenBackdrop3D';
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
  bottomShadow: string;
  accentRing: string;
}> = [
  {
    id: 'pizza',
    title: 'Pizza',
    featured: true,
    cardBg: 'bg-gradient-to-b from-rose-300 via-red-400 to-red-500 text-white',
    bottomShadow: 'shadow-[0_8px_0_#991B1B,0_12px_20px_rgba(69,26,3,0.3)] active:shadow-[0_2px_0_#991B1B]',
    accentRing: 'ring-4 ring-yellow-300',
  },
  {
    id: 'cake',
    title: 'Cake',
    cardBg: 'bg-gradient-to-b from-pink-200 via-pink-300 to-pink-400 text-[#451A03]',
    bottomShadow: 'shadow-[0_8px_0_#9D174D,0_12px_20px_rgba(69,26,3,0.25)] active:shadow-[0_2px_0_#9D174D]',
    accentRing: '',
  },
  {
    id: 'sundae',
    title: 'Ice Cream',
    cardBg: 'bg-gradient-to-b from-emerald-200 via-teal-300 to-emerald-400 text-[#451A03]',
    bottomShadow: 'shadow-[0_8px_0_#065F46,0_12px_20px_rgba(69,26,3,0.25)] active:shadow-[0_2px_0_#065F46]',
    accentRing: '',
  },
  {
    id: 'smoothie',
    title: 'Smoothie',
    cardBg: 'bg-gradient-to-b from-yellow-200 via-amber-300 to-amber-400 text-[#451A03]',
    bottomShadow: 'shadow-[0_8px_0_#92400E,0_12px_20px_rgba(69,26,3,0.25)] active:shadow-[0_2px_0_#92400E]',
    accentRing: '',
  },
];

const RecipeCardArt: React.FC<{ id: RecipeId }> = ({ id }) => {
  switch (id) {
    case 'pizza':
      return (
        <svg viewBox="0 0 140 140" className="w-28 h-28 sm:w-36 sm:h-36 drop-shadow-lg" fill="none">
          <circle cx="70" cy="77" r="56" fill="#B45309" />
          <circle cx="70" cy="70" r="56" fill="#F59E0B" stroke="#78350F" strokeWidth="4.5" />
          <circle cx="70" cy="70" r="45" fill="#EF4444" />
          <circle cx="70" cy="70" r="41" fill="#FDE047" opacity="0.94" />
          <circle cx="52" cy="56" r="10" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2.5" />
          <circle cx="88" cy="58" r="10" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2.5" />
          <circle cx="68" cy="88" r="10" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2.5" />
          <circle cx="74" cy="46" r="5.5" fill="#0F172A" />
          <circle cx="74" cy="46" r="2" fill="#FEF08A" />
          <circle cx="46" cy="82" r="5.5" fill="#0F172A" />
          <circle cx="46" cy="82" r="2" fill="#FEF08A" />
          <path d="M84 82C89 76 96 78 96 86" stroke="#10B981" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );
    case 'cake':
      return (
        <svg viewBox="0 0 140 140" className="w-28 h-28 sm:w-36 sm:h-36 drop-shadow-lg" fill="none">
          <ellipse cx="70" cy="116" rx="52" ry="13" fill="#94A3B8" />
          <ellipse cx="70" cy="112" rx="52" ry="13" fill="#FFFFFF" stroke="#475569" strokeWidth="4" />
          <path d="M32 62V102C32 112 108 112 108 102V62H32Z" fill="#F59E0B" stroke="#78350F" strokeWidth="4" />
          <ellipse cx="70" cy="62" rx="38" ry="15" fill="#EC4899" stroke="#831843" strokeWidth="4" />
          <path
            d="M32 62C32 74 42 80 48 76C54 72 58 84 68 82C78 80 82 70 90 74C98 78 108 72 108 62"
            fill="#EC4899"
            stroke="#831843"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <rect x="66" y="32" width="8" height="22" rx="3" fill="#38BDF8" stroke="#0C4A6E" strokeWidth="2.5" />
          <path d="M70 16C70 16 76 22 76 26C76 29 73.3 31 70 31C66.7 31 64 29 64 26C64 22 70 16 70 16Z" fill="#FDE047" stroke="#92400E" strokeWidth="2" />
          <circle cx="48" cy="56" r="7" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2.5" />
          <circle cx="92" cy="56" r="7" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2.5" />
        </svg>
      );
    case 'sundae':
      return (
        <svg viewBox="0 0 140 140" className="w-28 h-28 sm:w-36 sm:h-36 drop-shadow-lg" fill="none">
          <path d="M46 74H94L70 124L46 74Z" fill="#F59E0B" stroke="#78350F" strokeWidth="4" strokeLinejoin="round" />
          <path d="M55 86L79 102M85 86L61 102" stroke="#B45309" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="70" cy="64" r="24" fill="#FF5C8D" stroke="#9D174D" strokeWidth="4" />
          <circle cx="70" cy="40" r="21" fill="#34D399" stroke="#047857" strokeWidth="4" />
          <path d="M52 34C60 22 80 22 88 34C88 42 82 44 76 38C70 33 64 46 58 40C53 36 52 34 52 34Z" fill="#451A03" />
          <circle cx="70" cy="18" r="8" fill="#E11D48" stroke="#881337" strokeWidth="2.5" />
          <path d="M70 10C72 5 77 3 82 3" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'smoothie':
      return (
        <svg viewBox="0 0 140 140" className="w-28 h-28 sm:w-36 sm:h-36 drop-shadow-lg" fill="none">
          <path d="M78 96L88 22L106 16" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M78 96L88 22L106 16" stroke="#EF4444" strokeWidth="8" strokeDasharray="6 6" strokeLinejoin="round" />
          <path d="M44 42H96L88 116C87 121 82 124 77 124H63C58 124 53 121 52 116L44 42Z" fill="#F43F5E" stroke="#451A03" strokeWidth="4" strokeLinejoin="round" />
          <path d="M46 56H94" stroke="#FFFFFF" strokeWidth="4" opacity="0.55" />
          <ellipse cx="70" cy="42" rx="26" ry="6" fill="#F0F9FF" fillOpacity="0.7" stroke="#0C4A6E" strokeWidth="3.5" />
          <circle cx="62" cy="78" r="3.5" fill="#FFFFFF" opacity="0.6" />
          <circle cx="78" cy="94" r="4.5" fill="#FFFFFF" opacity="0.5" />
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
    <div className="relative flex flex-col w-full h-[100dvh] overflow-hidden touch-none select-none">
      <KitchenBackdrop3D />

      {/* Top Header */}
      <header className="relative z-20 flex items-center justify-between px-4 pt-3 pb-2 sm:px-8 sm:pt-5 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-b from-yellow-300 to-amber-400 border-4 border-[#451A03] shadow-[0_5px_0_#78350F] flex items-center justify-center">
            <ChefHatIcon className="w-8 h-8 sm:w-10 sm:h-10" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#451A03] bg-white/85 px-3.5 py-1 rounded-2xl border-3 border-[#451A03] shadow-[0_4px_0_#78350F] tracking-tight">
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
          className="w-14 h-14 rounded-2xl bg-gradient-to-b from-white to-slate-100 border-4 border-[#451A03] shadow-[0_5px_0_#78350F] active:translate-y-1 active:shadow-[0_1px_0_#78350F] flex items-center justify-center text-[#451A03] transition-all"
        >
          {muted ? <VolumeX className="w-7 h-7 text-rose-500" /> : <Volume2 className="w-7 h-7 text-emerald-600" />}
        </button>
      </header>

      {/* Main 2x2 Glossy 3D Arcade Recipe Cards */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-2 sm:px-8 sm:py-4 min-h-0">
        <div className="grid grid-cols-2 gap-3.5 sm:gap-6 w-full max-w-md lg:max-w-3xl h-full max-h-[580px]">
          {RECIPES.map((recipe, index) => (
            <button
              key={recipe.id}
              type="button"
              onClick={() => {
                sound.unlock();
                sound.playPop(1 + index * 0.08);
                onSelectRecipe(recipe.id);
              }}
              className={`relative overflow-hidden flex flex-col items-center justify-center rounded-[30px] border-4 border-[#451A03] active:translate-y-1.5 transition-all p-3 sm:p-5 ${recipe.cardBg} ${recipe.bottomShadow} ${recipe.accentRing}`}
            >
              {/* Glossy top-edge arcade reflection */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2 left-5 right-5 h-3.5 rounded-full bg-white/45"
              />

              {recipe.featured && (
                <div
                  aria-label="Featured"
                  className="absolute top-2 right-2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-yellow-300 border-3 border-[#451A03] flex items-center justify-center shadow-md animate-gentle-bob z-10"
                >
                  <Star className="w-6 h-6 text-[#78350F] fill-amber-500" />
                </div>
              )}

              <div className="animate-gentle-bob relative z-10" style={{ animationDelay: `${index * 0.22}s` }}>
                <RecipeCardArt id={recipe.id} />
              </div>

              <span className="mt-1 sm:mt-2 text-xl sm:text-2xl font-bold tracking-tight drop-shadow-sm relative z-10">
                {recipe.title}
              </span>
            </button>
          ))}
        </div>
      </main>

      {/* 3D Wooden Counter Lip */}
      <div className="relative z-20 h-6 sm:h-8 w-full wood-plank border-t-[5px] border-[#451A03] shrink-0" />
    </div>
  );
};
