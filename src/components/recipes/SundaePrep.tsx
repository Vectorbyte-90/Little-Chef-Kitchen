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
    <div className="flex flex-col flex-1 min-h-0 w-full relative">
      {/* Live 3D Sundae Counter Stage */}
      <div className="flex-1 flex items-end sm:items-center justify-center px-3 pb-2 sm:pb-4 min-h-0 counter-3d-stage">
        <div className="counter-3d-plane relative w-full max-w-[350px] sm:max-w-[420px] flex items-center justify-center">
          <div className="absolute -inset-x-8 -top-3 -bottom-5 rounded-[36px] wood-table-3d border-4 border-[#78350F]" />
          <div
            ref={plateRef}
            className="relative w-full max-w-[295px] sm:max-w-[350px] aspect-square flex items-center justify-center touch-none z-10 -translate-y-2"
          >
            <DishRenderer
              dish={{
                recipe: 'sundae',
                sundae,
                pizza: { shape: 'round', doughRolled: true, sauceType: 'tomato', sauceLevel: 0, sauceStrokes: [], cheeseCount: 0, toppings: [] },
                cake: { flavor: 'vanilla', frosting: null, frostingSpread: 0, frostingStrokes: [], decorations: [] },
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
              aria-label="Cone, bowl, and scoops"
              onClick={() => {
                sound.playPop(0.95);
                setTab('scoops');
              }}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-2xl border-4 border-[#451A03] font-bold text-sm transition-all active:translate-y-1 ${
                tab === 'scoops'
                  ? 'bg-gradient-to-b from-emerald-300 to-emerald-400 text-[#451A03] shadow-[0_5px_0_#065F46] scale-105'
                  : 'bg-white text-[#451A03]/80 shadow-[0_3px_0_#78350F]'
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
              className={`flex items-center gap-2 px-4 py-1.5 rounded-2xl border-4 border-[#451A03] font-bold text-sm transition-all active:translate-y-1 ${
                tab === 'toppings'
                  ? 'bg-gradient-to-b from-yellow-300 to-amber-400 text-[#451A03] shadow-[0_5px_0_#78350F] scale-105'
                  : 'bg-white text-[#451A03]/80 shadow-[0_3px_0_#78350F]'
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
                  bgClass="bg-gradient-to-b from-yellow-200 to-amber-300"
                >
                  <SundaeContainerIcon container="cone" className="w-11 h-11 sm:w-12 sm:h-12" />
                </DraggableIngredient>

                <DraggableIngredient
                  ariaLabel="Sundae bowl"
                  active={sundae.container === 'bowl'}
                  onTap={() => setContainer('bowl')}
                  bgClass="bg-gradient-to-b from-sky-200 to-sky-300"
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

            <button
              type="button"
              aria-label="Eat sundae"
              onClick={() => {
                sound.unlock();
                sound.playDing();
                onServe();
              }}
              className="relative overflow-hidden w-[68px] sm:w-24 h-32 sm:h-40 rounded-3xl border-4 border-[#14532D] bg-gradient-to-b from-emerald-300 via-emerald-400 to-green-600 shadow-[0_7px_0_#14532D] active:translate-y-[5px] active:shadow-[0_2px_0_#14532D] flex flex-col items-center justify-center gap-1 transition-all shrink-0 animate-pulse-glow"
            >
              <span aria-hidden="true" className="pointer-events-none absolute top-1.5 left-2.5 right-2.5 h-3 rounded-full bg-white/55" />
              <Check className="w-11 h-11 text-white stroke-[4] relative z-10" />
              <span className="text-xs sm:text-base font-bold text-white drop-shadow-sm relative z-10">Yum!</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
