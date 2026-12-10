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
    <div className="flex flex-col flex-1 min-h-0 w-full">
      {/* Live Cake Preview */}
      <div className="flex-1 flex items-center justify-center px-4 min-h-0">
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
          className="relative w-full max-w-[300px] sm:max-w-[360px] aspect-square flex items-center justify-center touch-none"
        >
          <DishRenderer
            dish={{
              recipe: 'cake',
              cake,
              pizza: { sauceLevel: 0, sauceStrokes: [], cheeseCount: 0, toppings: [] },
              sundae: { container: 'cone', scoops: [], syrup: null, whippedCream: false, sprinkles: false, cherry: false },
              smoothie: { ingredients: [], blended: false, blendingNow: false, blendedColor: '#FF758F', straw: null },
            }}
          />
        </div>
      </div>

      {/* Bottom Tray */}
      <div className="wood-plank border-t-4 border-[#4A2C1D] px-3 pt-2.5 pb-4 sm:px-6 sm:pb-5 shrink-0">
        <div className="max-w-xl mx-auto flex flex-col gap-2.5">
          {/* Big Visual Mode Tabs (Cake/Frosting vs Toppings/Candles) */}
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              aria-label="Cake flavor and frosting"
              onClick={() => {
                sound.playPop(0.95);
                setTab('base');
              }}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-2xl border-3 border-[#4A2C1D] font-bold text-sm transition-transform active:scale-95 ${
                tab === 'base'
                  ? 'bg-amber-300 text-[#4A2C1D] shadow-[0_3px_0_#4A2C1D]'
                  : 'bg-white/85 text-[#4A2C1D]/70'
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
              className={`flex items-center gap-2 px-4 py-1.5 rounded-2xl border-3 border-[#4A2C1D] font-bold text-sm transition-transform active:scale-95 ${
                tab === 'decor'
                  ? 'bg-pink-300 text-[#4A2C1D] shadow-[0_3px_0_#4A2C1D]'
                  : 'bg-white/85 text-[#4A2C1D]/70'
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
                    bgClass="bg-amber-50"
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
                    bgClass="bg-pink-50"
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
                    bgClass="bg-white"
                  >
                    <CakeDecorIcon type={d} className="w-12 h-12 sm:w-14 sm:h-14" />
                  </DraggableIngredient>
                ))}
              </div>
            )}

            {/* Big Glowing Green Bake Button */}
            <button
              type="button"
              aria-label="Bake cake"
              onClick={() => {
                sound.unlock();
                sound.playPop(1.25);
                onBake();
              }}
              className="w-20 sm:w-24 h-36 sm:h-40 rounded-3xl border-4 border-[#14532D] bg-gradient-to-b from-emerald-400 to-green-500 shadow-[0_6px_0_#14532D] active:translate-y-1.5 active:shadow-[0_2px_0_#14532D] flex flex-col items-center justify-center gap-1.5 transition-transform shrink-0 animate-pulse-glow"
            >
              <OvenButtonIcon className="w-12 h-12 sm:w-14 sm:h-14" />
              <span className="text-sm sm:text-base font-bold text-white drop-shadow-sm">Bake!</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
