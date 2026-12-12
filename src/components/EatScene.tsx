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

      {/* Central 3D Angled Counter Food Plate / Cup */}
      <div className="flex-1 flex items-center justify-center w-full min-h-0 relative counter-3d-stage z-10">
        {!isClean ? (
          <div className="counter-3d-plane relative w-full max-w-[360px] sm:max-w-[430px] flex items-center justify-center">
            <div className="absolute -inset-x-8 -top-3 -bottom-5 rounded-[36px] wood-table-3d border-4 border-[#78350F]" />
            {dish.recipe === 'pizza' && (
              <div className="absolute -inset-x-2 top-3 bottom-1 rounded-[28px] pizzeria-checkered-3d border-4 border-[#991B1B]" />
            )}

            <div
              onPointerDown={handleTapFood}
              className="relative w-full max-w-[300px] sm:max-w-[360px] aspect-square flex items-center justify-center cursor-pointer touch-none z-10 -translate-y-2"
            >
              <div key={chompKey} className={`w-full h-full ${chompKey > 0 ? 'animate-chomp' : ''}`}>
                <DishRenderer
                  dish={dish}
                  bakeProgress={dish.recipe === 'pizza' || dish.recipe === 'cake' ? 1 : 0}
                  bitesTaken={bites}
                />
              </div>

              {crumbs.map((c) => (
                <span
                  key={c.id}
                  className="pointer-events-none absolute w-4 h-4 rounded-full border-2 border-[#451A03] animate-ping"
                  style={{ left: c.x, top: c.y, backgroundColor: c.color }}
                />
              ))}

              {bites === 0 && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full border-4 border-dashed border-yellow-300 bg-yellow-300/25 animate-ping" />
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center animate-pop-in">
            <svg viewBox="0 0 260 220" className="w-64 h-56 sm:w-80 sm:h-64 drop-shadow-xl" fill="none">
              <ellipse cx="130" cy="136" rx="108" ry="64" fill="#94A3B8" stroke="#334155" strokeWidth="4.5" />
              <ellipse cx="130" cy="128" rx="108" ry="64" fill="#FFFFFF" stroke="#475569" strokeWidth="5" />
              <ellipse cx="130" cy="124" rx="76" ry="42" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="3" />
              <circle cx="104" cy="116" r="7" fill="#451A03" />
              <circle cx="156" cy="116" r="7" fill="#451A03" />
              <circle cx="90" cy="128" r="8" fill="#FB7185" opacity="0.75" />
              <circle cx="170" cy="128" r="8" fill="#FB7185" opacity="0.75" />
              <path d="M110 132C118 146 142 146 150 132" stroke="#451A03" strokeWidth="5" strokeLinecap="round" />
              <path d="M44 54L49 66L62 71L49 76L44 88L39 76L26 71L39 66Z" fill="#FDE047" stroke="#92400E" strokeWidth="2.5" />
              <path d="M214 42L218 52L228 56L218 60L214 70L210 60L200 56L210 52Z" fill="#38BDF8" stroke="#0C4A6E" strokeWidth="2.5" />
            </svg>
          </div>
        )}
      </div>

      {/* Bottom 3D Arcade Action Area */}
      <div className="w-full max-w-md flex items-center justify-center gap-4 pb-3 shrink-0 min-h-[96px] z-20">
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
              className="w-20 h-20 rounded-3xl bg-gradient-to-b from-yellow-300 to-amber-400 border-4 border-[#451A03] shadow-[0_7px_0_#78350F] active:translate-y-[5px] active:shadow-[0_2px_0_#78350F] flex items-center justify-center text-[#451A03] transition-all"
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
              className="relative overflow-hidden flex-1 max-w-[230px] h-20 rounded-3xl bg-gradient-to-b from-emerald-300 via-emerald-400 to-green-600 border-4 border-[#14532D] shadow-[0_7px_0_#14532D] active:translate-y-[5px] active:shadow-[0_2px_0_#14532D] flex items-center justify-center gap-3 text-white font-bold text-2xl animate-pulse-glow transition-all"
            >
              <span aria-hidden="true" className="pointer-events-none absolute top-1.5 left-4 right-4 h-3 rounded-full bg-white/55" />
              <RotateCcw className="w-9 h-9 stroke-[3] relative z-10" />
              <span className="relative z-10">Play Again</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
