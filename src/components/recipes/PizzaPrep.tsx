import React, { useRef, useState } from 'react';
import type { PizzaState, PizzaToppingType } from '../../types/game';
import { sound } from '../../utils/sound';
import { DraggableIngredient } from '../DraggableIngredient';
import { DishRenderer } from '../DishRenderer';
import {
  OvenButtonIcon,
  PizzaToppingIcon,
  ShreddedCheeseIcon,
  TomatoSauceIcon,
} from '../SvgFoodIcons';

interface PizzaPrepProps {
  pizza: PizzaState;
  onChange: (next: PizzaState) => void;
  onBake: () => void;
}

const TOPPINGS: PizzaToppingType[] = [
  'pepperoni',
  'mushroom',
  'olive',
  'pineapple',
  'pepper',
  'cheese',
];

export const PizzaPrep: React.FC<PizzaPrepProps> = ({ pizza, onChange, onBake }) => {
  const plateRef = useRef<HTMLDivElement | null>(null);
  const [selectedTopping, setSelectedTopping] = useState<PizzaToppingType | null>(null);
  const [spreading, setSpreading] = useState(false);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const lastSoundTime = useRef(0);

  /** Converts client pointer coordinates to normalized (-0.92..0.92) pizza surface coords */
  const clientToPizzaCoords = (clientX: number, clientY: number): { nx: number; ny: number } | null => {
    if (!plateRef.current) return null;
    const rect = plateRef.current.getBoundingClientRect();
    // DishRenderer uses a 300x300 viewBox with pizza center at (150, 148) and edible radius 82
    const svgX = ((clientX - rect.left) / rect.width) * 300 - 150;
    const svgY = ((clientY - rect.top) / rect.height) * 300 - 148;
    let nx = svgX / 82;
    let ny = svgY / 82;
    const dist = Math.hypot(nx, ny);
    if (dist > 1.15) return null; // outside pizza crust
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

    for (let attempt = 0; attempt < 18; attempt++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.sqrt(Math.random()) * 0.88;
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

  const addSaucePoint = (clientX: number, clientY: number) => {
    const pt = clientToPizzaCoords(clientX, clientY);
    if (!pt) return;

    const now = Date.now();
    if (now - lastSoundTime.current > 150) {
      sound.playSquish();
      lastSoundTime.current = now;
    }

    onChange({
      ...pizza,
      sauceLevel: Math.min(1, pizza.sauceLevel + 0.14),
      sauceStrokes: [...pizza.sauceStrokes.slice(-18), { x: pt.nx, y: pt.ny }],
    });
  };

  const handleTapSauce = () => {
    sound.playSquish();
    setSelectedTopping(null);
    onChange({
      ...pizza,
      sauceLevel: Math.min(1, pizza.sauceLevel + 0.35),
    });
  };

  const handleAddCheese = () => {
    sound.playSprinkle();
    setSelectedTopping(null);
    onChange({
      ...pizza,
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
    onChange({
      ...pizza,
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

    // 1. Check if grabbing an existing topping to slide it anywhere on the pizza
    let hitId: string | null = null;
    let minHit = 0.24;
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

    // 2. If a topping tool is active, tap places that topping right under the finger!
    if (selectedTopping) {
      addTopping(selectedTopping, pt);
      return;
    }

    // 3. Otherwise spread tomato sauce under finger
    setSpreading(true);
    if (pizza.sauceLevel < 1) {
      addSaucePoint(e.clientX, e.clientY);
    }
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
    if (spreading && pizza.sauceLevel < 1) {
      addSaucePoint(e.clientX, e.clientY);
    }
  };

  const handlePizzaPointerUp = () => {
    setSpreading(false);
    setDraggingId(null);
  };

  const needSauce = pizza.sauceLevel < 0.2;
  const needCheese = !needSauce && pizza.cheeseCount === 0;
  const readyToBake = pizza.sauceLevel > 0 || pizza.cheeseCount > 0 || pizza.toppings.length > 0;

  return (
    <div className="flex flex-col flex-1 min-h-0 w-full">
      {/* Live Pizza Stage */}
      <div className="flex-1 flex items-center justify-center px-4 min-h-0 relative">
        <div
          ref={plateRef}
          onPointerDown={handlePizzaPointerDown}
          onPointerMove={handlePizzaPointerMove}
          onPointerUp={handlePizzaPointerUp}
          onPointerCancel={handlePizzaPointerUp}
          className="relative w-full max-w-[300px] sm:max-w-[360px] aspect-square flex items-center justify-center touch-none cursor-pointer"
        >
          <DishRenderer
            dish={{
              recipe: 'pizza',
              pizza,
              cake: { flavor: 'vanilla', frosting: null, frostingSpread: 0, frostingStrokes: [], decorations: [] },
              sundae: { container: 'cone', scoops: [], syrup: null, whippedCream: false, sprinkles: false, cherry: false },
              smoothie: { ingredients: [], blended: false, blendingNow: false, blendedColor: '#FF758F', straw: null },
            }}
          />

          {/* Subtle visual cue when dough is completely blank */}
          {needSauce && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-red-500/20 border-4 border-dashed border-red-500 animate-ping" />
            </div>
          )}
        </div>
      </div>

      {/* Wooden Counter Ingredient Tray + Bake CTA */}
      <div className="wood-plank border-t-4 border-[#4A2C1D] px-3 pt-3 pb-4 sm:px-6 sm:pb-5 shrink-0">
        <div className="max-w-xl mx-auto flex items-center gap-2.5 sm:gap-4">
          {/* 4x2 Chunky Ingredient Grid */}
          <div className="grid grid-cols-4 gap-2 sm:gap-3 flex-1">
            <DraggableIngredient
              ariaLabel="Add tomato sauce"
              active={selectedTopping === null && pizza.sauceLevel < 1}
              onTap={handleTapSauce}
              onDropOnTarget={() => handleTapSauce()}
              dropTargetRef={plateRef}
              highlightPulse={needSauce}
              bgClass="bg-rose-50"
            >
              <TomatoSauceIcon className="w-11 h-11 sm:w-12 sm:h-12" />
            </DraggableIngredient>

            <DraggableIngredient
              ariaLabel="Sprinkle cheese"
              onTap={handleAddCheese}
              onDropOnTarget={() => handleAddCheese()}
              dropTargetRef={plateRef}
              highlightPulse={needCheese}
              bgClass="bg-amber-50"
            >
              <ShreddedCheeseIcon className="w-11 h-11 sm:w-12 sm:h-12" />
            </DraggableIngredient>

            {TOPPINGS.map((t) => (
              <DraggableIngredient
                key={t}
                ariaLabel={`Add ${t}`}
                active={selectedTopping === t}
                onTap={() => addTopping(t)}
                onDropOnTarget={(_nx, _ny, clientX, clientY) => {
                  const pt = clientToPizzaCoords(clientX, clientY);
                  addTopping(t, pt ?? undefined);
                }}
                dropTargetRef={plateRef}
              >
                <PizzaToppingIcon type={t} className="w-11 h-11 sm:w-12 sm:h-12" />
              </DraggableIngredient>
            ))}
          </div>

          {/* Big Glowing Green Bake Button */}
          <button
            type="button"
            aria-label="Bake pizza"
            onClick={() => {
              sound.unlock();
              sound.playPop(1.25);
              onBake();
            }}
            className={`w-20 sm:w-24 h-36 sm:h-40 rounded-3xl border-4 border-[#14532D] bg-gradient-to-b from-emerald-400 to-green-500 shadow-[0_6px_0_#14532D] active:translate-y-1.5 active:shadow-[0_2px_0_#14532D] flex flex-col items-center justify-center gap-1.5 transition-transform shrink-0 ${
              readyToBake ? 'animate-pulse-glow' : 'opacity-90'
            }`}
          >
            <OvenButtonIcon className="w-12 h-12 sm:w-14 sm:h-14" />
            <span className="text-sm sm:text-base font-bold text-white drop-shadow-sm">Bake!</span>
          </button>
        </div>
      </div>
    </div>
  );
};
