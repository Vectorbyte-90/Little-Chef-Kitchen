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
      {/* Cute Vibrant 3D Toy Oven */}
      <div className="relative flex items-center justify-center w-full max-w-[320px] sm:max-w-[380px] z-10">
        <div className="absolute -top-10 left-1/4 w-8 h-8 rounded-full bg-white/85 blur-[2px] animate-steam" />
        <div
          className="absolute -top-14 left-1/2 w-10 h-10 rounded-full bg-white/90 blur-[2px] animate-steam"
          style={{ animationDelay: '0.5s' }}
        />
        <div
          className="absolute -top-10 right-1/4 w-8 h-8 rounded-full bg-white/85 blur-[2px] animate-steam"
          style={{ animationDelay: '1s' }}
        />

        <div className="w-full rounded-[38px] bg-gradient-to-b from-emerald-300 via-emerald-400 to-emerald-500 border-[5px] border-[#065F46] shadow-[0_12px_0_#065F46,0_22px_30px_rgba(69,26,3,0.35)] p-4 sm:p-6">
          <div className="flex items-center justify-between px-3 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-yellow-300 border-3 border-[#451A03] flex items-center justify-center shadow-sm">
                <div
                  className="w-1 h-3.5 bg-[#451A03] rounded-full origin-bottom"
                  style={{ transform: `rotate(${progress * 260}deg)` }}
                />
              </div>
              <div className="w-8 h-8 rounded-full bg-rose-400 border-3 border-[#451A03] shadow-sm" />
            </div>

            <div
              className={`w-6 h-6 rounded-full border-3 border-[#451A03] transition-colors ${
                finished ? 'bg-yellow-300 scale-125' : 'bg-orange-500 animate-pulse'
              }`}
            />
          </div>

          <div
            className="relative w-full aspect-square rounded-[28px] border-[5px] border-[#451A03] overflow-hidden flex items-center justify-center shadow-inner"
            style={{
              background: finished
                ? 'radial-gradient(circle, #FEF9C3 0%, #FACC15 100%)'
                : `radial-gradient(circle, #FEF3C7 0%, rgba(239, 68, 68, ${0.42 + progress * 0.45}) 100%)`,
            }}
          >
            <div className="absolute bottom-6 left-4 right-4 h-2.5 bg-[#451A03]/40 rounded-full" />

            <div className="w-[84%] h-[84%]">
              <DishRenderer dish={dish} bakeProgress={progress} showPlate={false} />
            </div>

            <div className="pointer-events-none absolute top-3 left-4 w-5 h-24 rounded-full bg-white/40 rotate-12" />

            {finished && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none animate-pop-in">
                <Sparkles className="w-24 h-24 text-yellow-300 drop-shadow-lg" />
              </div>
            )}
          </div>

          <div className="mt-4 mx-auto w-2/3 h-4.5 rounded-full bg-white border-3 border-[#451A03] shadow-sm" />
        </div>
      </div>

      {/* Progress Dots */}
      <div className="mt-6 flex items-center gap-3 z-10">
        {[0.25, 0.55, 0.85, 1].map((threshold, i) => (
          <div
            key={i}
            className={`w-5 h-5 rounded-full border-3 border-[#451A03] transition-all duration-300 ${
              progress >= threshold ? 'bg-yellow-300 scale-125 shadow-sm' : 'bg-white/80'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
