import { useCallback, useState } from 'react';
import { Home, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import type { ActiveDishData, GameStage, RecipeId } from './types/game';
import { sound } from './utils/sound';
import { HomeMenu } from './components/HomeMenu';
import { KitchenBackdrop3D } from './components/KitchenBackdrop3D';
import { PizzaPrep } from './components/recipes/PizzaPrep';
import { CakePrep } from './components/recipes/CakePrep';
import { SundaePrep } from './components/recipes/SundaePrep';
import { SmoothiePrep } from './components/recipes/SmoothiePrep';
import { OvenScene } from './components/OvenScene';
import { EatScene } from './components/EatScene';

function createFreshDish(recipe: RecipeId): ActiveDishData {
  return {
    recipe,
    pizza: {
      shape: 'round',
      doughRolled: false,
      sauceType: 'tomato',
      sauceLevel: 0,
      sauceStrokes: [],
      cheeseCount: 0,
      toppings: [],
    },
    cake: {
      flavor: 'vanilla',
      frosting: null,
      frostingSpread: 0,
      frostingStrokes: [],
      decorations: [],
    },
    sundae: {
      container: 'cone',
      scoops: [],
      syrup: null,
      whippedCream: false,
      sprinkles: false,
      cherry: false,
    },
    smoothie: {
      ingredients: [],
      blended: false,
      blendingNow: false,
      blendedColor: '#FF758F',
      straw: null,
    },
  };
}

export default function App() {
  const [stage, setStage] = useState<GameStage>('menu');
  const [dish, setDish] = useState<ActiveDishData>(() => createFreshDish('pizza'));
  const [muted, setMuted] = useState(false);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    sound.setMuted(next);
    if (!next) {
      sound.playPop(1.2);
    }
  };

  const startRecipe = (recipe: RecipeId) => {
    setDish(createFreshDish(recipe));
    setStage('prep');
  };

  const resetCurrentRecipe = () => {
    sound.unlock();
    sound.playPop(0.85);
    setDish(createFreshDish(dish.recipe));
    setStage('prep');
  };

  const handleFinishOven = useCallback(() => {
    setStage('eat');
  }, []);

  if (stage === 'menu') {
    return (
      <HomeMenu
        onSelectRecipe={startRecipe}
        muted={muted}
        onToggleMute={toggleMute}
      />
    );
  }

  return (
    <div className="relative flex flex-col w-full h-[100dvh] overflow-hidden touch-none select-none">
      <KitchenBackdrop3D />

      {/* Toddler-friendly 3D Top Kitchen Bar */}
      <header className="relative flex items-center justify-between px-4 pt-3 pb-1.5 sm:px-6 shrink-0 z-30">
        <button
          type="button"
          aria-label="Back to recipes"
          onClick={() => {
            sound.unlock();
            sound.playPop(0.9);
            setStage('menu');
          }}
          className="w-14 h-14 rounded-2xl bg-gradient-to-b from-yellow-300 to-amber-400 border-4 border-[#451A03] shadow-[0_5px_0_#78350F] active:translate-y-1 active:shadow-[0_1px_0_#78350F] flex items-center justify-center text-[#451A03] transition-all"
        >
          <Home className="w-8 h-8 stroke-[2.8]" />
        </button>

        <div className="flex items-center gap-2.5">
          {stage === 'prep' && (
            <button
              type="button"
              aria-label="Start over"
              onClick={resetCurrentRecipe}
              className="w-14 h-14 rounded-2xl bg-gradient-to-b from-white to-slate-100 border-4 border-[#451A03] shadow-[0_5px_0_#78350F] active:translate-y-1 active:shadow-[0_1px_0_#78350F] flex items-center justify-center text-[#451A03] transition-all"
            >
              <RotateCcw className="w-7 h-7 stroke-[2.8]" />
            </button>
          )}

          <button
            type="button"
            aria-label={muted ? 'Unmute sounds' : 'Mute sounds'}
            onClick={() => {
              sound.unlock();
              toggleMute();
            }}
            className="w-14 h-14 rounded-2xl bg-gradient-to-b from-white to-slate-100 border-4 border-[#451A03] shadow-[0_5px_0_#78350F] active:translate-y-1 active:shadow-[0_1px_0_#78350F] flex items-center justify-center text-[#451A03] transition-all"
          >
            {muted ? (
              <VolumeX className="w-7 h-7 text-rose-500" />
            ) : (
              <Volume2 className="w-7 h-7 text-emerald-600" />
            )}
          </button>
        </div>
      </header>

      {/* Active Game Stage */}
      {stage === 'prep' && dish.recipe === 'pizza' && (
        <PizzaPrep
          pizza={dish.pizza}
          onChange={(pizza) => setDish((d) => ({ ...d, pizza }))}
          onBake={() => setStage('cooking')}
        />
      )}

      {stage === 'prep' && dish.recipe === 'cake' && (
        <CakePrep
          cake={dish.cake}
          onChange={(cake) => setDish((d) => ({ ...d, cake }))}
          onBake={() => setStage('cooking')}
        />
      )}

      {stage === 'prep' && dish.recipe === 'sundae' && (
        <SundaePrep
          sundae={dish.sundae}
          onChange={(sundae) => setDish((d) => ({ ...d, sundae }))}
          onServe={() => setStage('eat')}
        />
      )}

      {stage === 'prep' && dish.recipe === 'smoothie' && (
        <SmoothiePrep
          smoothie={dish.smoothie}
          onChange={(smoothie) => setDish((d) => ({ ...d, smoothie }))}
          onServe={() => setStage('eat')}
        />
      )}

      {stage === 'cooking' && (
        <OvenScene dish={dish} onDone={handleFinishOven} />
      )}

      {stage === 'eat' && (
        <EatScene
          dish={dish}
          onPlayAgain={resetCurrentRecipe}
          onHome={() => setStage('menu')}
        />
      )}
    </div>
  );
}
