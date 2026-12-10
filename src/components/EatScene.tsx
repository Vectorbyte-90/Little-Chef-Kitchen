import React, { useState } from 'react';
import { Home, RotateCcw, Star } from 'lucide-react';
import type { ActiveDishData } from '../types/game';
import { sound } from '../utils/sound';
import { ConfettiCanvas } from './ConfettiCanvas';
import { DishRenderer } from './DishRenderer';

interface EatSceneProps {
  dish: ActiveDishData;
  onPlayAgain: () => void;
  onHome: () => void;
}

interface Crumb {
  id: number;
  x: number;
  y: number;
  color: string;
}

const MAX_BITES = 6;

const CRUMB_COLORS: Record<ActiveDishData['recipe'], string[]> = {
  pizza: ['#E8A44C', '#E53935', '#FFD54F'],
  cake: ['#FF70A6', '#FCD34D', '#F43F5E'],
  sundae: ['#FF85A1', '#6EE7B7', '#EAB308'],
  smoothie: ['#FF758F', '#FDE047', '#38BDF8'],
};

export const EatScene: React.FC<EatSceneProps> = ({ dish, onPlayAgain, onHome }) => {
  const [bites, setBites] = useState(0);
  const [chompKey, setChompKey] = useState(0);
  const [crumbs, setCrumbs] = useState<Crumb[]>([]);

  const isClean = bites >= MAX_BITES;

  const handleTapFood = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isClean) return;
    sound.unlock();

    if (dish.recipe === 'smoothie') {
      sound.playSlurp();
    } else {
      sound.playCrunch();
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    const palette = CRUMB_COLORS[dish.recipe];
    const newCrumbs: Crumb[] = Array.from({ length: 5 }).map((_, i) => ({
      id: Date.now() + i + Math.random(),
      x: relX + (Math.random() - 0.5) * 44,
      y: relY + (Math.random() - 0.5) * 44,
      color: palette[i % palette.length],
    }));
    setCrumbs((prev) => [...prev.slice(-12), ...newCrumbs]);
    setChompKey((k) => k + 1);

    const nextBites = bites + 1;
    setBites(nextBites);

    if (nextBites >= MAX_BITES) {
      setTimeout(() => {
        sound.playCelebrate();
      }, 180);
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-between px-4 py-4 min-h-0 relative">
      <ConfettiCanvas active={isClean} />

      {/* Bite Progress Stars at Top */}
      <div className="flex items-center gap-2 pt-1 shrink-0">
        {Array.from({ length: MAX_BITES }).map((_, i) => (
          <Star
            key={i}
            className={`w-7 h-7 sm:w-8 sm:h-8 transition-all duration-300 ${
              i < bites
                ? 'text-[#4A2C1D] fill-amber-400 scale-110'
                : 'text-[#4A2C1D]/25 fill-white/60 scale-95'
            }`}
          />
        ))}
      </div>

      {/* Central Interactive Food Plate / Cup */}
      <div className="flex-1 flex items-center justify-center w-full min-h-0 relative">
        {!isClean ? (
          <div
            onPointerDown={handleTapFood}
            className="relative w-full max-w-[310px] sm:max-w-[370px] aspect-square flex items-center justify-center cursor-pointer touch-none"
          >
            <div key={chompKey} className={`w-full h-full ${chompKey > 0 ? 'animate-chomp' : ''}`}>
              <DishRenderer
                dish={dish}
                bakeProgress={dish.recipe === 'pizza' || dish.recipe === 'cake' ? 1 : 0}
                bitesTaken={bites}
              />
            </div>

            {/* Flying Crumbs */}
            {crumbs.map((c) => (
              <span
                key={c.id}
                className="pointer-events-none absolute w-4 h-4 rounded-full border-2 border-[#4A2C1D] animate-ping"
                style={{ left: c.x, top: c.y, backgroundColor: c.color }}
              />
            ))}

            {/* Friendly Tap Hint Ring before first bite */}
            {bites === 0 && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 rounded-full border-4 border-dashed border-amber-500/80 bg-amber-300/20 animate-ping" />
              </div>
            )}
          </div>
        ) : (
          /* Clean Plate Happy Celebration! */
          <div className="flex flex-col items-center justify-center animate-pop-in">
            <svg viewBox="0 0 260 220" className="w-64 h-56 sm:w-80 sm:h-64 drop-shadow-lg" fill="none">
              <ellipse cx="130" cy="128" rx="108" ry="64" fill="#FFFFFF" stroke="#4A2C1D" strokeWidth="5" />
              <ellipse cx="130" cy="124" rx="76" ry="42" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="3" />
              {/* Happy Smiling Face on Clean Plate */}
              <circle cx="104" cy="116" r="7" fill="#4A2C1D" />
              <circle cx="156" cy="116" r="7" fill="#4A2C1D" />
              <circle cx="90" cy="128" r="8" fill="#FDA4AF" opacity="0.7" />
              <circle cx="170" cy="128" r="8" fill="#FDA4AF" opacity="0.7" />
              <path
                d="M110 132C118 146 142 146 150 132"
                stroke="#4A2C1D"
                strokeWidth="5"
                strokeLinecap="round"
              />
              {/* Sparkle stars */}
              <path d="M44 54L49 66L62 71L49 76L44 88L39 76L26 71L39 66Z" fill="#FACC15" stroke="#4A2C1D" strokeWidth="2.5" />
              <path d="M214 42L218 52L228 56L218 60L214 70L210 60L200 56L210 52Z" fill="#38BDF8" stroke="#4A2C1D" strokeWidth="2.5" />
            </svg>
          </div>
        )}
      </div>

      {/* Bottom Action Area */}
      <div className="w-full max-w-md flex items-center justify-center gap-4 pb-3 shrink-0 min-h-[96px]">
        {isClean && (
          <div className="flex items-center justify-center gap-4 w-full animate-pop-in">
            <button
              type="button"
              aria-label="Home menu"
              onClick={() => {
                sound.unlock();
                sound.playPop(0.95);
                onHome();
              }}
              className="w-20 h-20 rounded-3xl bg-amber-300 border-4 border-[#4A2C1D] shadow-[0_6px_0_#4A2C1D] active:translate-y-1.5 active:shadow-[0_2px_0_#4A2C1D] flex items-center justify-center text-[#4A2C1D]"
            >
              <Home className="w-10 h-10 stroke-[2.8]" />
            </button>

            <button
              type="button"
              aria-label="Play again"
              onClick={() => {
                sound.unlock();
                sound.playPop(1.2);
                onPlayAgain();
              }}
              className="flex-1 max-w-[230px] h-20 rounded-3xl bg-gradient-to-b from-emerald-400 to-green-500 border-4 border-[#14532D] shadow-[0_6px_0_#14532D] active:translate-y-1.5 active:shadow-[0_2px_0_#14532D] flex items-center justify-center gap-3 text-white font-bold text-2xl animate-pulse-glow"
            >
              <RotateCcw className="w-9 h-9 stroke-[3]" />
              <span>Play Again</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
