export type RecipeId = 'pizza' | 'cake' | 'sundae' | 'smoothie';

export type GameStage = 'menu' | 'prep' | 'cooking' | 'eat' | 'celebrate';

export type PizzaShape = 'round' | 'heart' | 'star' | 'bear';
export type PizzaSauceType = 'tomato' | 'pesto' | 'cheddar';

export type PizzaToppingType =
  | 'pepperoni'
  | 'mushroom'
  | 'olive'
  | 'pineapple'
  | 'pepper'
  | 'tomato'
  | 'basil'
  | 'cheese';

export interface PlacedItem<T extends string = string> {
  id: string;
  type: T;
  /** Normalized coordinates from -1 to 1 relative to center of the food item */
  x: number;
  y: number;
  rotation: number;
  scale: number;
}

export interface PizzaState {
  shape: PizzaShape;
  doughRolled: boolean;
  sauceType: PizzaSauceType;
  sauceLevel: number; // 0 to 1
  sauceStrokes: Array<{ x: number; y: number; color: string }>;
  cheeseCount: number;
  toppings: PlacedItem<PizzaToppingType>[];
}

export type CakeFlavor = 'vanilla' | 'chocolate' | 'strawberry';
export type FrostingColor = 'pink' | 'chocolate' | 'vanilla';
export type CakeDecorType = 'strawberry' | 'sprinkles' | 'candle' | 'cherry';

export interface CakeState {
  flavor: CakeFlavor;
  frosting: FrostingColor | null;
  frostingSpread: number; // 0 to 1
  frostingStrokes: Array<{ x: number; y: number }>;
  decorations: PlacedItem<CakeDecorType>[];
}

export type SundaeContainer = 'cone' | 'bowl';
export type ScoopFlavor = 'strawberry' | 'chocolate' | 'mint' | 'vanilla';
export type SyrupFlavor = 'chocolate' | 'caramel';

export interface SundaeState {
  container: SundaeContainer;
  scoops: ScoopFlavor[]; // max 4
  syrup: SyrupFlavor | null;
  whippedCream: boolean;
  sprinkles: boolean;
  cherry: boolean;
}

export type SmoothieFruit = 'banana' | 'strawberry' | 'blueberry' | 'mango' | 'milk';

export interface SmoothieIngredient {
  id: string;
  type: SmoothieFruit;
  x: number;
  y: number;
  rotation: number;
}

export type StrawStyle = 'red' | 'rainbow' | 'mint';

export interface SmoothieState {
  ingredients: SmoothieIngredient[];
  blended: boolean;
  blendingNow: boolean;
  blendedColor: string;
  straw: StrawStyle | null;
}

export interface ActiveDishData {
  recipe: RecipeId;
  pizza: PizzaState;
  cake: CakeState;
  sundae: SundaeState;
  smoothie: SmoothieState;
}
