import React, { useRef, useState } from 'react';
import type { PizzaSauceType, PizzaShape, PizzaState, PizzaToppingType } from '../../types/game';
import { sound } from '../../utils/sound';
import { DraggableIngredient } from '../DraggableIngredient';
import { DishRenderer } from '../DishRenderer';
import { ParticleBurstCanvas, type ParticleBurstHandle } from '../ParticleBurstCanvas';
import {
  OvenButtonIcon,
  PizzaSauceIcon,
  PizzaShapeIcon,
  PizzaToppingIcon,
  RollingPinIcon,
  ShreddedCheeseIcon,
} from '../SvgFoodIcons';

interface PizzaPrepProps {
  pizza: PizzaState;
  onChange: (next: PizzaState) => void;
  onBake: () => void;
}

type PizzaTab = 'dough' | 'sauce' | 'toppings';

const SHAPES: PizzaShape[] = ['round', 'heart', 'star', 'bear'];
const SAUCES: PizzaSauceType[] = ['tomato', 'pesto', 'cheddar'];
const TOPPINGS: PizzaToppingType[] = [
  'pepperoni',
  'mushroom',
  'olive',
  'pineapple',
  'pepper',
  'tomato',
  'basil',
  'cheese',
];

const SAUCE_HEX: Record<PizzaSauceType, string> = {
  tomato: '#EF4444',
  pesto: '#10B981',
  cheddar: '#FACC15',
};

const TOPPING_BTN_BG: Record<PizzaToppingType, string> = {
  pepperoni: 'bg-gradient-to-b from-rose-200 to-rose-300',
  mushroom: 'bg-gradient-to-b from-amber-100 to-amber-200',
  olive: 'bg-gradient-to-b from-sky-200 to-sky-300',
  pineapple: 'bg-gradient-to-b from-yellow-200 to-amber-300',
  pepper: 'bg-gradient-to-b from-emerald-200 to-emerald-300',
  tomato: 'bg-gradient-to-b from-red-200 to-red-300',
  basil: 'bg-gradient-to-b from-teal-200 to-emerald-300',
  cheese: 'bg-gradient-to-b from-yellow-100 to-yellow-300',
};

export const PizzaPrep: React.FC<PizzaPrepProps> = ({ pizza, onChange, onBake }) => {
  const plateRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const burstRef = useRef<ParticleBurstHandle | null>(null);

  const [tab, setTab] = useState<PizzaTab>(pizza.doughRolled ? 'sauce' : 'dough');
  const [selectedTopping, setSelectedTopping] = useState<PizzaToppingType | null>(null);
  const [spreading, setSpreading] = useState(false);
  const [brushPos, setBrushPos] = useState<{ x: number; y: number } | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const lastSoundTime = useRef(0);

  /** Maps screen (clientX, clientY) accurately through the CSS 3D rotateX(22deg) transform into pizza surface coords */
  const clientToPizzaCoords = (clientX: number, clientY: number): { nx: number; ny: number } | null => {
    let svgX = 0;
    let svgY = 0;

    const svg = svgRef.current;
    const ctm = svg?.getScreenCTM();
    if (svg && ctm) {
      const pt = svg.createSVGPoint();
      pt.x = clientX;
      pt.y = clientY;
      const local = pt.matrixTransform(ctm.inverse());
      svgX = local.x - 150;
      svgY = local.y - 148;
    } else if (plateRef.current) {
      const rect = plateRef.current.getBoundingClientRect();
      svgX = ((clientX - rect.left) / rect.width) * 300 - 150;
      svgY = ((clientY - rect.top) / rect.height) * 300 - 148;
    } else {
      return null;
    }

    let nx = svgX / 82;
    let ny = svgY / 82;
    const dist = Math.hypot(nx, ny);
    if (dist > 1.18) return null;
    if (dist > 0.92) {
      nx = (nx / dist) * 0.92;
      ny = (ny / dist) * 0.92;
    }
    return { nx, ny };
  };

  /** Picks a nicely spaced spot anywhere across the pizza surface when tapping a button */
  const pickSpreadOutSpot = (): { nx: number; ny: number } => {
    let best = { nx: 0, ny: 0 };
    let bestMinDist = -1;

    for (let attempt = 0; attempt < 22; attempt++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.sqrt(Math.random()) * 0.85;
      const cx = Math.cos(angle) * radius;
      const cy = Math.sin(angle) * radius;

      let minDist = Infinity;
      for (const t of pizza.toppings) {
        const d = Math.hypot(cx - t.x, cy - t.y);
        if (d < minDist) minDist = d;
      }
      if (minDist > bestMinDist) {
        bestMinDist = minDist;
        best = { nx: cx, ny: cy };
      }
    }
    return best;
  };

  const rollDough = (shapeOverride?: PizzaShape) => {
    sound.playSquish();
    burstRef.current?.burst(0, 0, 'flour');
    onChange({
      ...pizza,
      shape: shapeOverride ?? pizza.shape,
      doughRolled: true,
    });
  };

  const pickShape = (shape: PizzaShape) => {
    sound.playPop(1.05);
    burstRef.current?.burst(0, 0, 'flour');
    onChange({
      ...pizza,
      shape,
      doughRolled: true,
    });
  };

  const pickSauce = (sauceType: PizzaSauceType) => {
    sound.playSquish();
    setSelectedTopping(null);
    setTab('sauce');
    burstRef.current?.burst(0, 0, 'topping');
    onChange({
      ...pizza,
      doughRolled: true,
      sauceType,
      sauceLevel: Math.min(1, Math.max(0.42, pizza.sauceLevel + 0.34)),
    });
  };

  const addSaucePoint = (clientX: number, clientY: number) => {
    const pt = clientToPizzaCoords(clientX, clientY);
    if (!pt) return;

    const now = Date.now();
    if (now - lastSoundTime.current > 140) {
      sound.playSquish();
      lastSoundTime.current = now;
    }

    setBrushPos({ x: clientX, y: clientY });

    onChange({
      ...pizza,
      doughRolled: true,
      sauceLevel: Math.min(1, pizza.sauceLevel + 0.12),
      sauceStrokes: [
        ...pizza.sauceStrokes.slice(-22),
        { x: pt.nx, y: pt.ny, color: SAUCE_HEX[pizza.sauceType] },
      ],
    });
  };

  const handleAddCheese = () => {
    sound.playSprinkle();
    setSelectedTopping(null);
    burstRef.current?.burst((Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 0.5, 'cheese');
    onChange({
      ...pizza,
      doughRolled: true,
      cheeseCount: Math.min(4, pizza.cheeseCount + 1),
    });
  };

  const addTopping = (type: PizzaToppingType, coords?: { nx: number; ny: number }) => {
    setSelectedTopping(type);
    if (type === 'cheese') {
      handleAddCheese();
      if (!coords) return;
    } else {
      sound.playPop(0.95 + Math.random() * 0.25);
    }

    const spot = coords ?? pickSpreadOutSpot();
    burstRef.current?.burst(spot.nx, spot.ny, 'topping');

    onChange({
      ...pizza,
      doughRolled: true,
      toppings: [
        ...pizza.toppings.slice(-28),
        {
          id: `${type}-${Date.now()}-${Math.random()}`,
          type,
          x: spot.nx,
          y: spot.ny,
          rotation: Math.round((Math.random() - 0.5) * 50),
          scale: 0.95 + Math.random() * 0.2,
        },
      ],
    });
  };

  const handlePizzaPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    sound.unlock();
    const pt = clientToPizzaCoords(e.clientX, e.clientY);
    if (!pt) return;

    if (!pizza.doughRolled && pizza.sauceLevel === 0 && pizza.cheeseCount === 0 && pizza.toppings.length === 0) {
      rollDough();
      return;
    }

    let hitId: string | null = null;
    let minHit = 0.25;
    for (let i = pizza.toppings.length - 1; i >= 0; i--) {
      const t = pizza.toppings[i];
      const d = Math.hypot(pt.nx - t.x, pt.ny - t.y);
      if (d < minHit) {
        minHit = d;
        hitId = t.id;
      }
    }

    if (hitId) {
      e.currentTarget.setPointerCapture(e.pointerId);
      setDraggingId(hitId);
      sound.playPop(1.1);
      return;
    }

    if (selectedTopping) {
      addTopping(selectedTopping, pt);
      return;
    }

    e.currentTarget.setPointerCapture(e.pointerId);
    setSpreading(true);
    addSaucePoint(e.clientX, e.clientY);
  };

  const handlePizzaPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (draggingId) {
      const pt = clientToPizzaCoords(e.clientX, e.clientY);
      if (!pt) return;
      onChange({
        ...pizza,
        toppings: pizza.toppings.map((t) =>
          t.id === draggingId ? { ...t, x: pt.nx, y: pt.ny } : t
        ),
      });
      return;
    }
    if (spreading) {
      addSaucePoint(e.clientX, e.clientY);
    }
  };

  const handlePizzaPointerUp = () => {
    setSpreading(false);
    setDraggingId(null);
    setBrushPos(null);
  };

  const readyToBake = pizza.sauceLevel > 0 || pizza.cheeseCount > 0 || pizza.toppings.length > 0;

  return (
    <div className="flex flex-col flex-1 min-h-0 w-full relative">
      {/* 3D Tilted Pizzeria Counter & Pizza Stage */}
      <div className="flex-1 flex items-end sm:items-center justify-center px-3 pb-2 sm:pb-4 min-h-0 relative counter-3d-stage">
        {/* Angled 3D Wooden Pizzeria Countertop */}
        <div className="counter-3d-plane relative w-full max-w-[360px] sm:max-w-[440px] flex items-center justify-center">
          {/* Thick 3D Wooden Counter Slab */}
          <div className="absolute -inset-x-8 -top-3 -bottom-5 rounded-[36px] wood-table-3d border-4 border-[#78350F]" />

          {/* Red & White Checkered Table Runner */}
          <div className="absolute -inset-x-2 top-3 bottom-1 rounded-[28px] pizzeria-checkered-3d border-4 border-[#991B1B]" />

          {/* Interactive 3D Wooden Peel + Pizza */}
          <div
            ref={plateRef}
            onPointerDown={handlePizzaPointerDown}
            onPointerMove={handlePizzaPointerMove}
            onPointerUp={handlePizzaPointerUp}
            onPointerCancel={handlePizzaPointerUp}
            className="relative w-full max-w-[300px] sm:max-w-[355px] aspect-square flex items-center justify-center touch-none cursor-pointer z-10 -translate-y-2"
          >
            <DishRenderer
              svgRef={svgRef}
              dish={{
                recipe: 'pizza',
                pizza,
                cake: { flavor: 'vanilla', frosting: null, frostingSpread: 0, frostingStrokes: [], decorations: [] },
                sundae: { container: 'cone', scoops: [], syrup: null, whippedCream: false, sprinkles: false, cherry: false },
                smoothie: { ingredients: [], blended: false, blendingNow: false, blendedColor: '#FF758F', straw: null },
              }}
            />

            {/* Golden Stars & Flour Puffs Particle Canvas */}
            <ParticleBurstCanvas ref={burstRef} />

            {/* Friendly pulse hint on dough ball */}
            {!pizza.doughRolled && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-yellow-300/35 border-4 border-dashed border-amber-500 animate-ping" />
              </div>
            )}
          </div>
        </div>

        {/* Screen-space Finger-following Sauce Ladle while brushing */}
        {brushPos && (
          <div
            className="pointer-events-none fixed -translate-x-1/2 -translate-y-3/4 drop-shadow-xl z-40"
            style={{
              left: brushPos.x,
              top: brushPos.y - 12,
            }}
          >
            <PizzaSauceIcon sauce={pizza.sauceType} className="w-16 h-16 -rotate-12" />
          </div>
        )}
      </div>

      {/* 3D Toy Arcade Ingredient Tray + Visual Stage Tabs + Bake CTA */}
      <div className="wood-plank border-t-[5px] border-[#451A03] px-3 pt-2.5 pb-4 sm:px-6 sm:pb-5 shrink-0 z-20 shadow-[0_-8px_20px_rgba(69,26,3,0.22)]">
        <div className="max-w-xl mx-auto flex flex-col gap-2.5">
          {/* 3 Glossy Arcade Stage Tabs */}
          <div className="flex items-center justify-center gap-2.5 sm:gap-4">
            <button
              type="button"
              aria-label="Dough and shapes"
              onClick={() => {
                sound.playPop(0.9);
                setSelectedTopping(null);
                setTab('dough');
              }}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-2xl border-4 border-[#451A03] font-bold text-sm transition-all active:translate-y-1 ${
                tab === 'dough'
                  ? 'bg-gradient-to-b from-yellow-300 to-amber-400 text-[#451A03] shadow-[0_5px_0_#78350F] scale-105'
                  : 'bg-white text-[#451A03]/80 shadow-[0_3px_0_#78350F]'
              }`}
            >
              <RollingPinIcon className="w-7 h-7" />
              <span>1</span>
            </button>

            <button
              type="button"
              aria-label="Sauce and cheese"
              onClick={() => {
                sound.playPop(1.05);
                setSelectedTopping(null);
                if (!pizza.doughRolled) {
                  onChange({ ...pizza, doughRolled: true });
                }
                setTab('sauce');
              }}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-2xl border-4 border-[#451A03] font-bold text-sm transition-all active:translate-y-1 ${
                tab === 'sauce'
                  ? 'bg-gradient-to-b from-rose-300 to-red-400 text-[#451A03] shadow-[0_5px_0_#7F1D1D] scale-105'
                  : 'bg-white text-[#451A03]/80 shadow-[0_3px_0_#78350F]'
              }`}
            >
              <PizzaSauceIcon sauce={pizza.sauceType} className="w-7 h-7" />
              <span>2</span>
            </button>

            <button
              type="button"
              aria-label="Pizza toppings"
              onClick={() => {
                sound.playPop(1.2);
                if (!pizza.doughRolled) {
                  onChange({ ...pizza, doughRolled: true });
                }
                setTab('toppings');
              }}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-2xl border-4 border-[#451A03] font-bold text-sm transition-all active:translate-y-1 ${
                tab === 'toppings'
                  ? 'bg-gradient-to-b from-emerald-300 to-emerald-400 text-[#451A03] shadow-[0_5px_0_#065F46] scale-105'
                  : 'bg-white text-[#451A03]/80 shadow-[0_3px_0_#78350F]'
              }`}
            >
              <PizzaToppingIcon type="pepperoni" className="w-7 h-7" />
              <span>3</span>
            </button>
          </div>

          {/* 3D Arcade Ingredient Buttons + Bake Button */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            {tab === 'dough' && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 flex-1">
                {SHAPES.map((shape) => (
                  <DraggableIngredient
                    key={shape}
                    ariaLabel={`${shape} pizza crust`}
                    active={pizza.doughRolled && pizza.shape === shape}
                    highlightPulse={!pizza.doughRolled && shape === 'round'}
                    onTap={() => pickShape(shape)}
                    onDropOnTarget={() => pickShape(shape)}
                    dropTargetRef={plateRef}
                    bgClass="bg-gradient-to-b from-yellow-200 to-amber-300"
                  >
                    <PizzaShapeIcon shape={shape} className="w-12 h-12 sm:w-14 sm:h-14" />
                  </DraggableIngredient>
                ))}
              </div>
            )}

            {tab === 'sauce' && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 flex-1">
                {SAUCES.map((sauce) => (
                  <DraggableIngredient
                    key={sauce}
                    ariaLabel={`${sauce} sauce`}
                    active={pizza.sauceLevel > 0 && pizza.sauceType === sauce && selectedTopping === null}
                    highlightPulse={pizza.sauceLevel === 0 && sauce === 'tomato'}
                    onTap={() => pickSauce(sauce)}
                    onDropOnTarget={() => pickSauce(sauce)}
                    dropTargetRef={plateRef}
                    bgClass={
                      sauce === 'tomato'
                        ? 'bg-gradient-to-b from-rose-200 to-red-300'
                        : sauce === 'pesto'
                        ? 'bg-gradient-to-b from-emerald-200 to-emerald-400'
                        : 'bg-gradient-to-b from-yellow-200 to-amber-300'
                    }
                  >
                    <PizzaSauceIcon sauce={sauce} className="w-12 h-12 sm:w-14 sm:h-14" />
                  </DraggableIngredient>
                ))}

                <DraggableIngredient
                  ariaLabel="Sprinkle cheese"
                  highlightPulse={pizza.sauceLevel > 0 && pizza.cheeseCount === 0}
                  onTap={handleAddCheese}
                  onDropOnTarget={() => handleAddCheese()}
                  dropTargetRef={plateRef}
                  bgClass="bg-gradient-to-b from-yellow-100 to-yellow-300"
                >
                  <ShreddedCheeseIcon className="w-12 h-12 sm:w-14 sm:h-14" />
                </DraggableIngredient>
              </div>
            )}

            {tab === 'toppings' && (
              <div className="grid grid-cols-4 gap-1.5 sm:gap-2.5 flex-1">
                {TOPPINGS.map((t) => (
                  <DraggableIngredient
                    key={t}
                    ariaLabel={`Add ${t}`}
                    active={selectedTopping === t}
                    bgClass={TOPPING_BTN_BG[t]}
                    onTap={() => addTopping(t)}
                    onDropOnTarget={(_nx, _ny, clientX, clientY) => {
                      const pt = clientToPizzaCoords(clientX, clientY);
                      addTopping(t, pt ?? undefined);
                    }}
                    dropTargetRef={plateRef}
                  >
                    <PizzaToppingIcon type={t} className="w-9 h-9 sm:w-12 sm:h-12" />
                  </DraggableIngredient>
                ))}
              </div>
            )}

            {/* Big Glossy 3D Arcade Bake Button */}
            <button
              type="button"
              aria-label="Bake pizza"
              onClick={() => {
                sound.unlock();
                sound.playPop(1.25);
                onBake();
              }}
              className={`relative overflow-hidden w-[68px] sm:w-24 h-32 sm:h-40 rounded-3xl border-4 border-[#14532D] bg-gradient-to-b from-emerald-300 via-emerald-400 to-green-600 shadow-[0_7px_0_#14532D,0_10px_16px_rgba(20,83,45,0.35)] active:translate-y-[5px] active:shadow-[0_2px_0_#14532D] flex flex-col items-center justify-center gap-1 transition-all shrink-0 ${
                readyToBake ? 'animate-pulse-glow' : 'opacity-95'
              }`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1.5 left-2.5 right-2.5 h-3 rounded-full bg-white/55"
              />
              <OvenButtonIcon className="w-10 h-10 sm:w-14 sm:h-14 relative z-10" />
              <span className="text-xs sm:text-base font-bold text-white drop-shadow-sm relative z-10">
                Bake!
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
