import React, { useEffect, useRef } from 'react';
import { Check } from 'lucide-react';
import type { SmoothieFruit, SmoothieState, StrawStyle } from '../../types/game';
import { sound } from '../../utils/sound';
import { DraggableIngredient } from '../DraggableIngredient';
import { DishRenderer } from '../DishRenderer';
import { BlendButtonIcon, SmoothieFruitIcon, StrawIcon } from '../SvgFoodIcons';

interface SmoothiePrepProps {
  smoothie: SmoothieState;
  onChange: (next: SmoothieState) => void;
  onServe: () => void;
}

const FRUITS: SmoothieFruit[] = ['banana', 'strawberry', 'blueberry', 'mango', 'milk'];
const STRAWS: StrawStyle[] = ['red', 'rainbow', 'mint'];

const FRUIT_RGB: Record<SmoothieFruit, [number, number, number]> = {
  banana: [253, 224, 71],
  strawberry: [244, 63, 94],
  blueberry: [99, 102, 241],
  mango: [251, 146, 60],
  milk: [255, 245, 248],
};

function computeBlendedColor(types: SmoothieFruit[]): string {
  if (types.length === 0) return '#FF758F';
  let r = 0;
  let g = 0;
  let b = 0;
  for (const t of types) {
    const rgb = FRUIT_RGB[t];
    r += rgb[0];
    g += rgb[1];
    b += rgb[2];
  }
  r = Math.round(r / types.length);
  g = Math.round(g / types.length);
  b = Math.round(b / types.length);
  return `rgb(${r}, ${g}, ${b})`;
}

export const SmoothiePrep: React.FC<SmoothiePrepProps> = ({ smoothie, onChange, onServe }) => {
  const blenderRef = useRef<HTMLDivElement | null>(null);
  const blendTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (blendTimerRef.current) clearTimeout(blendTimerRef.current);
    };
  }, []);

  const addFruit = (type: SmoothieFruit) => {
    if (smoothie.blended || smoothie.blendingNow) return;
    if (type === 'milk') sound.playSquish();
    else sound.playPop(0.95 + Math.random() * 0.3);

    onChange({
      ...smoothie,
      ingredients: [
        ...smoothie.ingredients.slice(-11),
        {
          id: `${type}-${Date.now()}-${Math.random()}`,
          type,
          x: (Math.random() - 0.5) * 1.4,
          y: (Math.random() - 0.5) * 1.2,
          rotation: Math.round((Math.random() - 0.5) * 40),
        },
      ],
    });
  };

  const handleBlend = () => {
    if (smoothie.blendingNow) return;
    sound.unlock();
    sound.playWhir(1.4);

    const activeIngredients =
      smoothie.ingredients.length > 0
        ? smoothie.ingredients
        : [{ id: 'default', type: 'strawberry' as SmoothieFruit, x: 0, y: 0, rotation: 0 }];

    const targetColor = computeBlendedColor(activeIngredients.map((i) => i.type));

    onChange({
      ...smoothie,
      ingredients: activeIngredients,
      blendingNow: true,
    });

    blendTimerRef.current = setTimeout(() => {
      sound.playDing();
      onChange({
        ...smoothie,
        ingredients: activeIngredients,
        blendingNow: false,
        blended: true,
        blendedColor: targetColor,
      });
    }, 1350);
  };

  const pickStraw = (straw: StrawStyle) => {
    sound.playPop(1.25);
    onChange({ ...smoothie, straw });
  };

  return (
    <div className="flex flex-col flex-1 min-h-0 w-full relative">
      {/* Live 3D Blender Counter Stage */}
      <div className="flex-1 flex flex-col items-center justify-end sm:justify-center px-3 pb-3 sm:pb-4 min-h-0 counter-3d-stage">
        <div className="relative w-full max-w-[350px] sm:max-w-[420px] flex items-center justify-center">
          <div className="counter-3d-plane absolute -inset-x-6 bottom-0 h-28 rounded-[32px] wood-table-3d border-4 border-[#78350F]" />
          <div
            ref={blenderRef}
            className={`relative w-full max-w-[265px] sm:max-w-[315px] aspect-square flex flex-col items-center justify-center touch-none z-10 ${
              smoothie.blendingNow ? 'animate-blender-shake' : ''
            }`}
          >
            <DishRenderer
              showPlate={false}
              dish={{
                recipe: 'smoothie',
                smoothie,
                pizza: { shape: 'round', doughRolled: true, sauceType: 'tomato', sauceLevel: 0, sauceStrokes: [], cheeseCount: 0, toppings: [] },
                cake: { flavor: 'vanilla', frosting: null, frostingSpread: 0, frostingStrokes: [], decorations: [] },
                sundae: { container: 'cone', scoops: [], syrup: null, whippedCream: false, sprinkles: false, cherry: false },
              }}
            />

            {!smoothie.blended && (
              <div className="-mt-7 w-36 h-12 rounded-2xl bg-gradient-to-b from-rose-400 to-red-600 border-4 border-[#451A03] shadow-[0_6px_0_#7F1D1D] flex items-center justify-center gap-2">
                <div className={`w-4 h-4 rounded-full border-2 border-[#451A03] ${smoothie.blendingNow ? 'bg-yellow-300 animate-ping' : 'bg-white'}`} />
                <div className="w-8 h-2.5 rounded-full bg-[#451A03]/30" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3D Toy Arcade Tray */}
      <div className="wood-plank border-t-[5px] border-[#451A03] px-3 pt-3 pb-4 sm:px-6 sm:pb-5 shrink-0 z-20">
        <div className="max-w-xl mx-auto flex items-center gap-2.5 sm:gap-4">
          {!smoothie.blended ? (
            <>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 sm:gap-3 flex-1">
                {FRUITS.map((fruit) => (
                  <DraggableIngredient
                    key={fruit}
                    ariaLabel={`Add ${fruit}`}
                    highlightPulse={smoothie.ingredients.length === 0 && fruit === 'strawberry'}
                    onTap={() => addFruit(fruit)}
                    onDropOnTarget={() => addFruit(fruit)}
                    dropTargetRef={blenderRef}
                  >
                    <SmoothieFruitIcon type={fruit} className="w-11 h-11 sm:w-12 sm:h-12" />
                  </DraggableIngredient>
                ))}
              </div>

              <button
                type="button"
                aria-label="Blend smoothie"
                disabled={smoothie.blendingNow}
                onClick={handleBlend}
                className={`relative overflow-hidden w-[76px] sm:w-26 h-32 sm:h-40 rounded-3xl border-4 border-[#451A03] bg-gradient-to-b from-yellow-300 via-amber-400 to-orange-500 shadow-[0_7px_0_#78350F] active:translate-y-[5px] active:shadow-[0_2px_0_#78350F] flex flex-col items-center justify-center gap-1 transition-all shrink-0 ${
                  smoothie.ingredients.length > 0 && !smoothie.blendingNow ? 'animate-pulse-glow' : ''
                }`}
              >
                <span aria-hidden="true" className="pointer-events-none absolute top-1.5 left-2.5 right-2.5 h-3 rounded-full bg-white/55" />
                <BlendButtonIcon className="w-11 h-11 sm:w-14 sm:h-14 relative z-10" />
                <span className="text-xs sm:text-base font-bold text-[#451A03] relative z-10">Blend!</span>
              </button>
            </>
          ) : (
            <>
              <div className="grid grid-cols-3 gap-3 flex-1">
                {STRAWS.map((style) => (
                  <DraggableIngredient
                    key={style}
                    ariaLabel={`Add ${style} straw`}
                    active={smoothie.straw === style}
                    highlightPulse={!smoothie.straw && style === 'red'}
                    onTap={() => pickStraw(style)}
                    onDropOnTarget={() => pickStraw(style)}
                    dropTargetRef={blenderRef}
                  >
                    <StrawIcon style={style} className="w-12 h-12 sm:w-14 sm:h-14" />
                  </DraggableIngredient>
                ))}
              </div>

              <button
                type="button"
                aria-label="Drink smoothie"
                onClick={() => {
                  sound.unlock();
                  sound.playDing();
                  onServe();
                }}
                className="relative overflow-hidden w-[76px] sm:w-26 h-24 sm:h-28 rounded-3xl border-4 border-[#14532D] bg-gradient-to-b from-emerald-300 via-emerald-400 to-green-600 shadow-[0_7px_0_#14532D] active:translate-y-[5px] active:shadow-[0_2px_0_#14532D] flex flex-col items-center justify-center gap-1 transition-all shrink-0 animate-pulse-glow"
              >
                <span aria-hidden="true" className="pointer-events-none absolute top-1.5 left-2.5 right-2.5 h-3 rounded-full bg-white/55" />
                <Check className="w-10 h-10 text-white stroke-[4] relative z-10" />
                <span className="text-xs sm:text-base font-bold text-white drop-shadow-sm relative z-10">Drink!</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
