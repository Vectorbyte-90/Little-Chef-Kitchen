import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import type { ActiveDishData } from '../types/game';
import { sound } from '../utils/sound';
import { DishRenderer } from './DishRenderer';

interface OvenSceneProps {
  dish: ActiveDishData;
  onDone: () => void;
}

export const OvenScene: React.FC<OvenSceneProps> = ({ dish, onDone }) => {
  const [progress, setProgress] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    sound.playSizzle(2.1);

    const start = performance.now();
    const duration = 2300;
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setProgress(p);
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setFinished(true);
        sound.playDing();
      }
    };
    raf = requestAnimationFrame(tick);

    const finishTimer = setTimeout(() => {
      onDone();
    }, 3300);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(finishTimer);
    };
  }, [onDone]);

  return (
    <div
      onClick={() => {
        if (finished) onDone();
      }}
      className="flex-1 flex flex-col items-center justify-center px-4 py-4 min-h-0 relative"
    >
      {/* Rising Steam Wisps */}
      <div className="relative flex items-center justify-center w-full max-w-[320px] sm:max-w-[380px]">
        <div className="absolute -top-10 left-1/4 w-8 h-8 rounded-full bg-white/75 blur-[2px] animate-steam" />
        <div
          className="absolute -top-14 left-1/2 w-10 h-10 rounded-full bg-white/80 blur-[2px] animate-steam"
          style={{ animationDelay: '0.5s' }}
        />
        <div
          className="absolute -top-10 right-1/4 w-8 h-8 rounded-full bg-white/75 blur-[2px] animate-steam"
          style={{ animationDelay: '1s' }}
        />

        {/* Cute Retro Pastel Oven */}
        <div className="w-full rounded-[38px] bg-gradient-to-b from-[#A7F3D0] to-[#6EE7B7] border-[5px] border-[#4A2C1D] shadow-[0_10px_0_#4A2C1D] p-4 sm:p-6">
          {/* Top Knobs Bar */}
          <div className="flex items-center justify-between px-3 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-amber-300 border-3 border-[#4A2C1D] flex items-center justify-center">
                <div
                  className="w-1 h-3 bg-[#4A2C1D] rounded-full origin-bottom"
                  style={{ transform: `rotate(${progress * 260}deg)` }}
                />
              </div>
              <div className="w-7 h-7 rounded-full bg-rose-300 border-3 border-[#4A2C1D]" />
            </div>

            {/* Warm indicator light */}
            <div
              className={`w-6 h-6 rounded-full border-3 border-[#4A2C1D] transition-colors ${
                finished ? 'bg-emerald-400 scale-125' : 'bg-orange-400 animate-pulse'
              }`}
            />
          </div>

          {/* Oven Glass Window */}
          <div
            className="relative w-full aspect-square rounded-[28px] border-[5px] border-[#4A2C1D] overflow-hidden flex items-center justify-center"
            style={{
              background: finished
                ? 'radial-gradient(circle, #FEF9C3 0%, #FDE047 100%)'
                : `radial-gradient(circle, #FFFBEB 0%, rgba(251, 146, 60, ${0.35 + progress * 0.55}) 100%)`,
            }}
          >
            {/* Oven Rack Lines */}
            <div className="absolute bottom-6 left-4 right-4 h-2 bg-[#4A2C1D]/35 rounded-full" />

            {/* The Player's Actual Dish Baking Inside! */}
            <div className="w-[82%] h-[82%]">
              <DishRenderer dish={dish} bakeProgress={progress} showPlate={false} />
            </div>

            {/* Glass reflection streak */}
            <div className="pointer-events-none absolute top-3 left-4 w-5 h-24 rounded-full bg-white/35 rotate-12" />

            {/* Sparkle Burst on Ding! */}
            {finished && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none animate-pop-in">
                <Sparkles className="w-24 h-24 text-amber-500 drop-shadow-lg" />
              </div>
            )}
          </div>

          {/* Oven Handle */}
          <div className="mt-4 mx-auto w-2/3 h-4 rounded-full bg-white border-3 border-[#4A2C1D] shadow-sm" />
        </div>
      </div>

      {/* Progress Dots (Zero Reading) */}
      <div className="mt-6 flex items-center gap-3">
        {[0.25, 0.55, 0.85, 1].map((threshold, i) => (
          <div
            key={i}
            className={`w-5 h-5 rounded-full border-3 border-[#4A2C1D] transition-all duration-300 ${
              progress >= threshold ? 'bg-amber-400 scale-115' : 'bg-white/70'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
