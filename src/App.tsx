import { useCallback, useState } from 'react';
import { Home, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import type { ActiveDishData, GameStage, RecipeId } from './types/game';
import { sound } from './utils/sound';
import { HomeMenu } from './components/HomeMenu';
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
    <div className="relative flex flex-col w-full h-[100dvh] overflow-hidden wood-table-bg touch-none select-none">
      {/* Toddler-friendly Top Kitchen Bar */}
      <header className="flex items-center justify-between px-4 pt-3 pb-1.5 sm:px-6 shrink-0 z-20">
        <button
          type="button"
          aria-label="Back to recipes"
          onClick={() => {
            sound.unlock();
            sound.playPop(0.9);
            setStage('menu');
          }}
          className="w-14 h-14 rounded-2xl bg-amber-300 border-4 border-[#4A2C1D] shadow-[0_4px_0_#4A2C1D] active:translate-y-1 active:shadow-none flex items-center justify-center text-[#4A2C1D] transition-transform"
        >
          <Home className="w-8 h-8 stroke-[2.6]" />
        </button>

        <div className="flex items-center gap-2.5">
          {stage === 'prep' && (
            <button
              type="button"
              aria-label="Start over"
              onClick={resetCurrentRecipe}
              className="w-14 h-14 rounded-2xl bg-white border-4 border-[#4A2C1D] shadow-[0_4px_0_#4A2C1D] active:translate-y-1 active:shadow-none flex items-center justify-center text-[#4A2C1D] transition-transform"
            >
              <RotateCcw className="w-7 h-7 stroke-[2.6]" />
            </button>
          )}

          <button
            type="button"
            aria-label={muted ? 'Unmute sounds' : 'Mute sounds'}
            onClick={() => {
              sound.unlock();
              toggleMute();
            }}
            className="w-14 h-14 rounded-2xl bg-white border-4 border-[#4A2C1D] shadow-[0_4px_0_#4A2C1D] active:translate-y-1 active:shadow-none flex items-center justify-center text-[#4A2C1D] transition-transform"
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
