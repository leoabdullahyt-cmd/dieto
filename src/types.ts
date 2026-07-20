export type UserProfile = {
  age: number | '';
  weight: number | '';
  heightFeet: number | '';
  heightInches: number | '';
  gender: 'male' | 'female' | 'other' | '';
  goal: 'loss' | 'maintain' | 'gain' | '';
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active' | '';
  dietaryPreference: 'any' | 'vegetarian' | 'vegan' | 'keto' | 'paleo' | '';
  targetCalories: number | '';
  allergies: string;
};

export type BMIResult = {
  score: number;
  category: string;
};

export type Meal = {
  name: string;
  description: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  time: string;
  imageKeywords: string;
};

export type DailyMeals = {
  breakfast: Meal;
  lunch: Meal;
  dinner: Meal;
  snacks: Meal[];
};

export type DailyPlan = {
  dayNumber: number;
  meals: DailyMeals;
  dailyNotes: string;
};

export type DietPlan = {
  overview: string;
  dailyTargets: {
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
    waterLiters: number;
  };
  weeklyPlan: DailyPlan[];
  shoppingList: {
    category: string;
    items: string[];
  }[];
  exerciseRecommendations: string[];
  tips: string[];
};
