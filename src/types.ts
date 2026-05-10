export interface UserProfile {
  name: string;
  aiApiKey?: string;
  aiProvider?: 'anthropic' | 'openai';
  weight?: number; // lbs
  height?: number; // total inches
  gender?: 'male' | 'female' | 'other';
  createdAt: string;
}

export interface FoodEntry {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  servingSize: number;
  servingUnit: string;
  barcode?: string;
  source: 'scan' | 'ai' | 'manual';
}

export interface MealLog {
  id: string;
  date: string;
  meal: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  entries: FoodEntry[];
  timestamp: number;
}

export interface NutritionGoals {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  source: 'ai' | 'manual';
}

export interface StarredFood {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  servingSize: number;
  servingUnit: string;
  barcode?: string;
  source: 'scan' | 'ai' | 'manual';
  starredAt: number;
}

export interface WeightEntry {
  id: string;
  date: string;
  weight: number;
  timestamp: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}
