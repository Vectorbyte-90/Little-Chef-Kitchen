import React, { useRef, useState } from 'react';
import { Check } from 'lucide-react';
import type { ScoopFlavor, SundaeContainer, SundaeState, SyrupFlavor } from '../../types/game';
import { sound } from '../../utils/sound';
import { DraggableIngredient } from '../DraggableIngredient';
import { DishRenderer } from '../DishRenderer';
import {
  CakeDecorIcon,
  ScoopIcon,
  SundaeContainerIcon,
  SyrupIcon,
  WhippedCreamIcon,
} from '../SvgFoodIcons';

interface SundaePrepProps {
  sundae: SundaeState;
  onChange: (next: SundaeState) => void;
  onServe: () => void;
}

const SCOOPS: ScoopFlavor[] = ['strawberry', 'chocolate', 'mint', 'vanilla'];

export const SundaePrep: React.FC<SundaePrepProps> = ({ sundae, onChange, onServe }) => {
  const plateRef = useRef<HTMLDivElement | null>(null);
  const [tab, setTab] = useState<'scoops' | 'toppings'>('scoops');

  const setContainer = (container: SundaeContainer) => {
    sound.playPop(0.9);
    onChange({ ...sundae, container });
  };

  const addScoop = (flavor: ScoopFlavor) => {
    sound.playPop(1 + sundae.scoops.length * 0.12);
    const nextScoops =
      sundae.scoops.length >= 4
        ? [...sundae.scoops.slice(1), flavor]
        : [...sundae.scoops, flavor];
    onChange({ ...sundae, scoops: nextScoops });
  };

  const pickSyrup = (syrup: SyrupFlavor) => {
    sound.playSquish();
    onChange({ ...sundae, syrup });
  };

  const toggleWhipped = () => {
    sound.playSquish();
    onChange({ ...sundae, whippedCream: true });
  };

  const toggleSprinkles = () => {
    sound.playSprinkle();
    onChange({ ...sundae, sprinkles: true });
  };

  const toggleCherry = () => {
    sound.playPop(1.3);
    onChange({ ...sundae, cherry: true });
  };

  return (
    <div className="flex flex-col flex-1 min-h-0 w-full">
      {/* Live Sundae Preview */}
      <div className="flex-1 flex items-center justify-center px-4 min-h-0">
        <div
          ref={plateRef}
          className="relative w-full max-w-[300px] sm:max-w-[360px] aspect-square flex items-center justify-center touch-none"
        >
          <DishRenderer
            dish={{
              recipe: 'sundae',
              sundae,
              pizza: { sauceLevel: 0, sauceStrokes: [], cheeseCount: 0, toppings: [] },
              cake: { flavor: 'vanilla', frosting: null, frostingSpread: 0, frostingStrokes: [], decorations: [] },
              smoothie: { ingredients: [], blended: false, blendingNow: false, blendedColor: '#FF758F', straw: null },
            }}
          />
        </div>
      </div>

      {/* Bottom Tray */}
      <div className="wood-plank border-t-4 border-[#4A2C1D] px-3 pt-2.5 pb-4 sm:px-6 sm:pb-5 shrink-0">
        <div className="max-w-xl mx-auto flex flex-col gap-2.5">
          {/* Visual Stage Tabs */}
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              aria-label="Cone, bowl, and scoops"
              onClick={() => {
                sound.playPop(0.95);
                setTab('scoops');
              }}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-2xl border-3 border-[#4A2C1D] font-bold text-sm transition-transform active:scale-95 ${
                tab === 'scoops'
                  ? 'bg-emerald-200 text-[#4A2C1D] shadow-[0_3px_0_#4A2C1D]'
                  : 'bg-white/85 text-[#4A2C1D]/70'
              }`}
            >
              <ScoopIcon flavor="strawberry" className="w-7 h-7" />
              <span>1</span>
            </button>

            <button
              type="button"
              aria-label="Syrup and toppings"
              onClick={() => {
                sound.playPop(1.15);
                setTab('toppings');
              }}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-2xl border-3 border-[#4A2C1D] font-bold text-sm transition-transform active:scale-95 ${
                tab === 'toppings'
                  ? 'bg-amber-300 text-[#4A2C1D] shadow-[0_3px_0_#4A2C1D]'
                  : 'bg-white/85 text-[#4A2C1D]/70'
              }`}
            >
              <CakeDecorIcon type="cherry" className="w-7 h-7" />
              <span>2</span>
            </button>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-4">
            {tab === 'scoops' ? (
              <div className="grid grid-cols-3 gap-2 sm:gap-3 flex-1">
                <DraggableIngredient
                  ariaLabel="Waffle cone"
                  active={sundae.container === 'cone'}
                  onTap={() => setContainer('cone')}
                  bgClass="bg-amber-50"
                >
                  <SundaeContainerIcon container="cone" className="w-11 h-11 sm:w-12 sm:h-12" />
                </DraggableIngredient>

                <DraggableIngredient
                  ariaLabel="Sundae bowl"
                  active={sundae.container === 'bowl'}
                  onTap={() => setContainer('bowl')}
                  bgClass="bg-sky-50"
                >
                  <SundaeContainerIcon container="bowl" className="w-11 h-11 sm:w-12 sm:h-12" />
                </DraggableIngredient>

                {SCOOPS.map((flavor) => (
                  <DraggableIngredient
                    key={flavor}
                    ariaLabel={`Add ${flavor} scoop`}
                    highlightPulse={sundae.scoops.length === 0 && flavor === 'strawberry'}
                    onTap={() => addScoop(flavor)}
                    onDropOnTarget={() => addScoop(flavor)}
                    dropTargetRef={plateRef}
                  >
                    <ScoopIcon flavor={flavor} className="w-11 h-11 sm:w-12 sm:h-12" />
                  </DraggableIngredient>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-2 sm:gap-3 flex-1">
                <DraggableIngredient
                  ariaLabel="Chocolate syrup"
                  active={sundae.syrup === 'chocolate'}
                  onTap={() => pickSyrup('chocolate')}
                  onDropOnTarget={() => pickSyrup('chocolate')}
                  dropTargetRef={plateRef}
                >
                  <SyrupIcon flavor="chocolate" className="w-11 h-11 sm:w-12 sm:h-12" />
                </DraggableIngredient>

                <DraggableIngredient
                  ariaLabel="Caramel syrup"
                  active={sundae.syrup === 'caramel'}
                  onTap={() => pickSyrup('caramel')}
                  onDropOnTarget={() => pickSyrup('caramel')}
                  dropTargetRef={plateRef}
                >
                  <SyrupIcon flavor="caramel" className="w-11 h-11 sm:w-12 sm:h-12" />
                </DraggableIngredient>

                <DraggableIngredient
                  ariaLabel="Whipped cream"
                  active={sundae.whippedCream}
                  onTap={toggleWhipped}
                  onDropOnTarget={toggleWhipped}
                  dropTargetRef={plateRef}
                >
                  <WhippedCreamIcon className="w-11 h-11 sm:w-12 sm:h-12" />
                </DraggableIngredient>

                <DraggableIngredient
                  ariaLabel="Rainbow sprinkles"
                  active={sundae.sprinkles}
                  onTap={toggleSprinkles}
                  onDropOnTarget={toggleSprinkles}
                  dropTargetRef={plateRef}
                >
                  <CakeDecorIcon type="sprinkles" className="w-11 h-11 sm:w-12 sm:h-12" />
                </DraggableIngredient>

                <DraggableIngredient
                  ariaLabel="Cherry on top"
                  active={sundae.cherry}
                  onTap={toggleCherry}
                  onDropOnTarget={toggleCherry}
                  dropTargetRef={plateRef}
                >
                  <CakeDecorIcon type="cherry" className="w-11 h-11 sm:w-12 sm:h-12" />
                </DraggableIngredient>
              </div>
            )}

            {/* Big Glowing Green Serve Button */}
            <button
              type="button"
              aria-label="Eat sundae"
              onClick={() => {
                sound.unlock();
                sound.playDing();
                onServe();
              }}
              className="w-20 sm:w-24 h-36 sm:h-40 rounded-3xl border-4 border-[#14532D] bg-gradient-to-b from-emerald-400 to-green-500 shadow-[0_6px_0_#14532D] active:translate-y-1.5 active:shadow-[0_2px_0_#14532D] flex flex-col items-center justify-center gap-1.5 transition-transform shrink-0 animate-pulse-glow"
            >
              <Check className="w-12 h-12 text-white stroke-[4]" />
              <span className="text-sm sm:text-base font-bold text-white drop-shadow-sm">Yum!</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
