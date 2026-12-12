import React, { useRef, useState } from 'react';
import type { CakeDecorType, CakeFlavor, CakeState, FrostingColor } from '../../types/game';
import { sound } from '../../utils/sound';
import { DraggableIngredient } from '../DraggableIngredient';
import { DishRenderer } from '../DishRenderer';
import { CakeDecorIcon, CakeFlavorIcon, FrostingIcon, OvenButtonIcon } from '../SvgFoodIcons';

interface CakePrepProps {
  cake: CakeState;
  onChange: (next: CakeState) => void;
  onBake: () => void;
}

const FLAVORS: CakeFlavor[] = ['vanilla', 'chocolate', 'strawberry'];
const FROSTINGS: FrostingColor[] = ['pink', 'chocolate', 'vanilla'];
const DECORS: CakeDecorType[] = ['strawberry', 'sprinkles', 'candle', 'cherry'];

export const CakePrep: React.FC<CakePrepProps> = ({ cake, onChange, onBake }) => {
  const plateRef = useRef<HTMLDivElement | null>(null);
  const [tab, setTab] = useState<'base' | 'decor'>('base');
  const [spreading, setSpreading] = useState(false);
  const lastSoundTime = useRef(0);

  const spreadFrostingPoint = (clientX: number, clientY: number) => {
    if (!plateRef.current) return;
    const rect = plateRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const nx = (clientX - cx) / (rect.width / 2);
    const ny = (clientY - cy) / (rect.height / 2);
    if (Math.hypot(nx, ny) > 0.78) return;

    const now = Date.now();
    if (now - lastSoundTime.current > 150) {
      sound.playSquish();
      lastSoundTime.current = now;
    }

    onChange({
      ...cake,
      frosting: cake.frosting ?? 'pink',
      frostingSpread: Math.min(1, cake.frostingSpread + 0.16),
      frostingStrokes: [...cake.frostingStrokes.slice(-14), { x: nx, y: ny }],
    });
  };

  const pickFlavor = (flavor: CakeFlavor) => {
    sound.playPop(1.05);
    onChange({ ...cake, flavor });
  };

  const pickFrosting = (color: FrostingColor) => {
    sound.playSquish();
    onChange({
      ...cake,
      frosting: color,
      frostingSpread: Math.min(1, Math.max(0.55, cake.frostingSpread + 0.35)),
    });
  };

  const addDecor = (type: CakeDecorType, x?: number, y?: number) => {
    if (type === 'sprinkles') sound.playSprinkle();
    else sound.playPop(1.1 + Math.random() * 0.25);

    const nx = x ?? (Math.random() - 0.5) * 1.1;
    const ny = y ?? (Math.random() - 0.5) * 0.9;

    onChange({
      ...cake,
      decorations: [
        ...cake.decorations.slice(-24),
        {
          id: `${type}-${Date.now()}-${Math.random()}`,
          type,
          x: Math.max(-0.75, Math.min(0.75, nx)),
          y: Math.max(-0.65, Math.min(0.65, ny)),
          rotation: type === 'candle' ? 0 : Math.round((Math.random() - 0.5) * 35),
          scale: 0.95 + Math.random() * 0.15,
        },
      ],
    });
  };

  return (
    <div className="flex flex-col flex-1 min-h-0 w-full relative">
      {/* Live 3D Cake Counter Stage */}
      <div className="flex-1 flex items-end sm:items-center justify-center px-3 pb-2 sm:pb-4 min-h-0 counter-3d-stage">
        <div className="counter-3d-plane relative w-full max-w-[350px] sm:max-w-[420px] flex items-center justify-center">
          <div className="absolute -inset-x-8 -top-3 -bottom-5 rounded-[36px] wood-table-3d border-4 border-[#78350F]" />
          <div
            ref={plateRef}
            onPointerDown={(e) => {
              sound.unlock();
              setSpreading(true);
              if (tab === 'base' || cake.frosting) {
                spreadFrostingPoint(e.clientX, e.clientY);
              }
            }}
            onPointerMove={(e) => {
              if (spreading && (tab === 'base' || cake.frosting)) {
                spreadFrostingPoint(e.clientX, e.clientY);
              }
            }}
            onPointerUp={() => setSpreading(false)}
            onPointerCancel={() => setSpreading(false)}
            className="relative w-full max-w-[295px] sm:max-w-[350px] aspect-square flex items-center justify-center touch-none z-10 -translate-y-2"
          >
            <DishRenderer
              dish={{
                recipe: 'cake',
                cake,
                pizza: { shape: 'round', doughRolled: true, sauceType: 'tomato', sauceLevel: 0, sauceStrokes: [], cheeseCount: 0, toppings: [] },
                sundae: { container: 'cone', scoops: [], syrup: null, whippedCream: false, sprinkles: false, cherry: false },
                smoothie: { ingredients: [], blended: false, blendingNow: false, blendedColor: '#FF758F', straw: null },
              }}
            />
          </div>
        </div>
      </div>

      {/* 3D Toy Arcade Tray */}
      <div className="wood-plank border-t-[5px] border-[#451A03] px-3 pt-2.5 pb-4 sm:px-6 sm:pb-5 shrink-0 z-20">
        <div className="max-w-xl mx-auto flex flex-col gap-2.5">
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              aria-label="Cake flavor and frosting"
              onClick={() => {
                sound.playPop(0.95);
                setTab('base');
              }}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-2xl border-4 border-[#451A03] font-bold text-sm transition-all active:translate-y-1 ${
                tab === 'base'
                  ? 'bg-gradient-to-b from-yellow-300 to-amber-400 text-[#451A03] shadow-[0_5px_0_#78350F] scale-105'
                  : 'bg-white text-[#451A03]/80 shadow-[0_3px_0_#78350F]'
              }`}
            >
              <CakeFlavorIcon flavor={cake.flavor} className="w-7 h-7" />
              <span>1</span>
            </button>

            <button
              type="button"
              aria-label="Cake decorations"
              onClick={() => {
                sound.playPop(1.15);
                setTab('decor');
              }}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-2xl border-4 border-[#451A03] font-bold text-sm transition-all active:translate-y-1 ${
                tab === 'decor'
                  ? 'bg-gradient-to-b from-pink-300 to-pink-400 text-[#451A03] shadow-[0_5px_0_#9D174D] scale-105'
                  : 'bg-white text-[#451A03]/80 shadow-[0_3px_0_#78350F]'
              }`}
            >
              <CakeDecorIcon type="candle" className="w-7 h-7" />
              <span>2</span>
            </button>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-4">
            {tab === 'base' ? (
              <div className="grid grid-cols-3 gap-2 sm:gap-3 flex-1">
                {FLAVORS.map((f) => (
                  <DraggableIngredient
                    key={f}
                    ariaLabel={`${f} cake`}
                    active={cake.flavor === f}
                    onTap={() => pickFlavor(f)}
                    onDropOnTarget={() => pickFlavor(f)}
                    dropTargetRef={plateRef}
                    bgClass="bg-gradient-to-b from-yellow-100 to-amber-200"
                  >
                    <CakeFlavorIcon flavor={f} className="w-11 h-11 sm:w-12 sm:h-12" />
                  </DraggableIngredient>
                ))}
                {FROSTINGS.map((c) => (
                  <DraggableIngredient
                    key={c}
                    ariaLabel={`${c} frosting`}
                    active={cake.frosting === c}
                    highlightPulse={!cake.frosting}
                    onTap={() => pickFrosting(c)}
                    onDropOnTarget={() => pickFrosting(c)}
                    dropTargetRef={plateRef}
                    bgClass="bg-gradient-to-b from-pink-100 to-pink-200"
                  >
                    <FrostingIcon color={c} className="w-11 h-11 sm:w-12 sm:h-12" />
                  </DraggableIngredient>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 flex-1">
                {DECORS.map((d) => (
                  <DraggableIngredient
                    key={d}
                    ariaLabel={`Add ${d}`}
                    onTap={() => addDecor(d)}
                    onDropOnTarget={(nx, ny) => addDecor(d, nx, ny)}
                    dropTargetRef={plateRef}
                    bgClass="bg-gradient-to-b from-white to-sky-100"
                  >
                    <CakeDecorIcon type={d} className="w-12 h-12 sm:w-14 sm:h-14" />
                  </DraggableIngredient>
                ))}
              </div>
            )}

            <button
              type="button"
              aria-label="Bake cake"
              onClick={() => {
                sound.unlock();
                sound.playPop(1.25);
                onBake();
              }}
              className="relative overflow-hidden w-[68px] sm:w-24 h-32 sm:h-40 rounded-3xl border-4 border-[#14532D] bg-gradient-to-b from-emerald-300 via-emerald-400 to-green-600 shadow-[0_7px_0_#14532D] active:translate-y-[5px] active:shadow-[0_2px_0_#14532D] flex flex-col items-center justify-center gap-1 transition-all shrink-0 animate-pulse-glow"
            >
              <span aria-hidden="true" className="pointer-events-none absolute top-1.5 left-2.5 right-2.5 h-3 rounded-full bg-white/55" />
              <OvenButtonIcon className="w-10 h-10 sm:w-14 sm:h-14 relative z-10" />
              <span className="text-xs sm:text-base font-bold text-white drop-shadow-sm relative z-10">Bake!</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
