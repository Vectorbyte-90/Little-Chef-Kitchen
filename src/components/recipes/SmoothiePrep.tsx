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
    <div className="flex flex-col flex-1 min-h-0 w-full">
      {/* Live Blender Stage */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 min-h-0">
        <div
          ref={blenderRef}
          className={`relative w-full max-w-[270px] sm:max-w-[320px] aspect-square flex flex-col items-center justify-center touch-none ${
            smoothie.blendingNow ? 'animate-blender-shake' : ''
          }`}
        >
          <DishRenderer
            showPlate={false}
            dish={{
              recipe: 'smoothie',
              smoothie,
              pizza: { sauceLevel: 0, sauceStrokes: [], cheeseCount: 0, toppings: [] },
              cake: { flavor: 'vanilla', frosting: null, frostingSpread: 0, frostingStrokes: [], decorations: [] },
              sundae: { container: 'cone', scoops: [], syrup: null, whippedCream: false, sprinkles: false, cherry: false },
            }}
          />

          {/* Blender motor base beneath pitcher when not yet served */}
          {!smoothie.blended && (
            <div className="-mt-7 w-36 h-12 rounded-2xl bg-rose-500 border-4 border-[#4A2C1D] shadow-md flex items-center justify-center gap-2">
              <div className={`w-4 h-4 rounded-full border-2 border-[#4A2C1D] ${smoothie.blendingNow ? 'bg-yellow-300 animate-ping' : 'bg-white'}`} />
              <div className="w-8 h-2.5 rounded-full bg-[#4A2C1D]/30" />
            </div>
          )}
        </div>
      </div>

      {/* Bottom Tray */}
      <div className="wood-plank border-t-4 border-[#4A2C1D] px-3 pt-3 pb-4 sm:px-6 sm:pb-5 shrink-0">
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

              {/* Big Glowing Blend Button */}
              <button
                type="button"
                aria-label="Blend smoothie"
                disabled={smoothie.blendingNow}
                onClick={handleBlend}
                className={`w-22 sm:w-26 h-36 sm:h-40 rounded-3xl border-4 border-[#4A2C1D] bg-gradient-to-b from-amber-300 to-orange-400 shadow-[0_6px_0_#4A2C1D] active:translate-y-1.5 active:shadow-[0_2px_0_#4A2C1D] flex flex-col items-center justify-center gap-1.5 transition-transform shrink-0 ${
                  smoothie.ingredients.length > 0 && !smoothie.blendingNow ? 'animate-pulse-glow' : ''
                }`}
              >
                <BlendButtonIcon className="w-12 h-12 sm:w-14 sm:h-14" />
                <span className="text-sm sm:text-base font-bold text-[#4A2C1D]">Blend!</span>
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

              {/* Big Glowing Green Drink Button */}
              <button
                type="button"
                aria-label="Drink smoothie"
                onClick={() => {
                  sound.unlock();
                  sound.playDing();
                  onServe();
                }}
                className="w-22 sm:w-26 h-24 sm:h-28 rounded-3xl border-4 border-[#14532D] bg-gradient-to-b from-emerald-400 to-green-500 shadow-[0_6px_0_#14532D] active:translate-y-1.5 active:shadow-[0_2px_0_#14532D] flex flex-col items-center justify-center gap-1 transition-transform shrink-0 animate-pulse-glow"
              >
                <Check className="w-11 h-11 text-white stroke-[4]" />
                <span className="text-sm sm:text-base font-bold text-white drop-shadow-sm">Drink!</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
