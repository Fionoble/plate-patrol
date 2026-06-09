import { useState, useEffect, useCallback, useMemo } from 'preact/hooks';
import * as db from './db';
import type { UserProfile, MealLog, FoodEntry, NutritionGoals, StarredFood, WeightEntry } from './types';

export function useProfile() {
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    db.getProfile().then((p) => {
      if (p) {
        setProfile(p);
      } else {
        const defaultProfile: UserProfile = { name: 'User', createdAt: new Date().toISOString() };
        db.saveProfile(defaultProfile);
        setProfile(defaultProfile);
      }
    });
  }, []);

  const updateProfile = useCallback(async (updates: Partial<UserProfile>) => {
    if (!profile) return;
    const updated = { ...profile, ...updates };
    await db.saveProfile(updated);
    setProfile(updated);
  }, [profile]);

  return { profile, updateProfile };
}

const DEFAULT_GOALS: NutritionGoals = {
  calories: 2000,
  protein: 150,
  carbs: 200,
  fats: 65,
  source: 'manual',
};

export function useNutrition(date: string) {
  const [meals, setMeals] = useState<MealLog[]>([]);
  const [goals, setGoals] = useState<NutritionGoals>(DEFAULT_GOALS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      db.getMealLogsForDate(date),
      db.getNutritionGoals(date),
    ]).then(([mealLogs, savedGoals]) => {
      setMeals(mealLogs);
      if (savedGoals) setGoals(savedGoals);
      setLoading(false);
    });
  }, [date]);

  const totals = useMemo(() => {
    let calories = 0, protein = 0, carbs = 0, fats = 0;
    for (const meal of meals) {
      for (const entry of meal.entries) {
        calories += entry.calories;
        protein += entry.protein;
        carbs += entry.carbs;
        fats += entry.fats;
      }
    }
    return { calories, protein, carbs, fats };
  }, [meals]);

  const addFoodToMeal = useCallback(async (mealType: MealLog['meal'], food: FoodEntry) => {
    let mealToSave: MealLog | null = null;
    setMeals((prev) => {
      const existing = prev.find((m) => m.meal === mealType);
      if (existing) {
        const updated: MealLog = { ...existing, entries: [...existing.entries, food] };
        mealToSave = updated;
        return prev.map((m) => m.id === updated.id ? updated : m);
      } else {
        const newMeal: MealLog = {
          id: `${date}-${mealType}`,
          date,
          meal: mealType,
          entries: [food],
          timestamp: Date.now(),
        };
        mealToSave = newMeal;
        return [...prev, newMeal];
      }
    });
    if (mealToSave) await db.saveMealLog(mealToSave);
  }, [date]);

  const updateFoodInMeal = useCallback(async (mealType: MealLog['meal'], foodId: string, updated: FoodEntry) => {
    let mealToSave: MealLog | null = null;
    setMeals((prev) => {
      const existing = prev.find((m) => m.meal === mealType);
      if (!existing) return prev;
      const updatedEntries = existing.entries.map((e) => (e.id === foodId ? { ...updated, id: foodId } : e));
      const updatedMeal: MealLog = { ...existing, entries: updatedEntries };
      mealToSave = updatedMeal;
      return prev.map((m) => (m.id === updatedMeal.id ? updatedMeal : m));
    });
    if (mealToSave) await db.saveMealLog(mealToSave);
  }, []);

  const removeFoodFromMeal = useCallback(async (mealType: MealLog['meal'], foodId: string) => {
    let mealToSave: MealLog | null = null;
    let mealToDelete: string | null = null;
    setMeals((prev) => {
      const existing = prev.find((m) => m.meal === mealType);
      if (!existing) return prev;
      const updatedEntries = existing.entries.filter((e) => e.id !== foodId);
      if (updatedEntries.length === 0) {
        mealToDelete = existing.id;
        return prev.filter((m) => m.id !== existing.id);
      } else {
        const updated: MealLog = { ...existing, entries: updatedEntries };
        mealToSave = updated;
        return prev.map((m) => m.id === updated.id ? updated : m);
      }
    });
    if (mealToDelete) await db.deleteMealLog(mealToDelete);
    if (mealToSave) await db.saveMealLog(mealToSave);
  }, []);

  const updateGoals = useCallback(async (newGoals: NutritionGoals) => {
    await db.saveNutritionGoals(date, newGoals);
    setGoals(newGoals);
  }, [date]);

  return { meals, goals, totals, loading, addFoodToMeal, updateFoodInMeal, removeFoodFromMeal, updateGoals };
}

export interface RecentFoodItem {
  food: FoodEntry;
  frequency: number;
  lastUsed: number;
  score: number;
}

export function useRecentFoods() {
  const [recentFoods, setRecentFoods] = useState<RecentFoodItem[]>([]);
  const [starredFoods, setStarredFoods] = useState<StarredFood[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const [allMeals, starred] = await Promise.all([
      db.getRecentMealLogs(90),
      db.getStarredFoods(),
    ]);

    const foodMap = new Map<string, { food: FoodEntry; frequency: number; lastUsed: number }>();
    for (const meal of allMeals) {
      for (const entry of meal.entries) {
        const key = entry.name.toLowerCase().trim();
        const existing = foodMap.get(key);
        if (existing) {
          existing.frequency++;
          existing.lastUsed = Math.max(existing.lastUsed, meal.timestamp);
          if (meal.timestamp > existing.lastUsed) {
            existing.food = entry;
          }
        } else {
          foodMap.set(key, { food: entry, frequency: 1, lastUsed: meal.timestamp });
        }
      }
    }

    const now = Date.now();
    const items: RecentFoodItem[] = [];
    for (const { food, frequency, lastUsed } of foodMap.values()) {
      const daysSince = (now - lastUsed) / (1000 * 60 * 60 * 24);
      const recencyScore = Math.max(0, 1 - daysSince / 30);
      const score = frequency * 0.6 + recencyScore * 10 * 0.4;
      items.push({ food, frequency, lastUsed, score });
    }
    items.sort((a, b) => b.score - a.score);

    setRecentFoods(items);
    setStarredFoods(starred);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const toggleStar = useCallback(async (food: FoodEntry) => {
    const key = food.name.toLowerCase().trim();
    const existing = starredFoods.find((s) => s.name.toLowerCase().trim() === key);
    if (existing) {
      await db.unstarFood(existing.id);
      setStarredFoods((prev) => prev.filter((s) => s.id !== existing.id));
    } else {
      const starred = await db.starFood(food);
      setStarredFoods((prev) => [...prev, starred]);
    }
  }, [starredFoods]);

  const isStarred = useCallback((foodName: string) => {
    const key = foodName.toLowerCase().trim();
    return starredFoods.some((s) => s.name.toLowerCase().trim() === key);
  }, [starredFoods]);

  return { recentFoods, starredFoods, loading, toggleStar, isStarred, reload: load };
}

export function useWeightHistory() {
  const [entries, setEntries] = useState<WeightEntry[]>([]);

  useEffect(() => {
    db.getWeightHistory().then(setEntries);
  }, []);

  const addEntry = useCallback(async (weight: number) => {
    const today = new Date().toISOString().slice(0, 10);
    const existingToday = entries.find((e) => e.date === today);
    const entry: WeightEntry = {
      id: existingToday?.id || `weight-${Date.now()}`,
      date: today,
      weight,
      timestamp: new Date().toISOString(),
    };
    await db.saveWeightEntry(entry);
    setEntries((prev) => {
      const filtered = prev.filter((e) => e.date !== today);
      return [entry, ...filtered].sort((a, b) => b.date.localeCompare(a.date));
    });
  }, [entries]);

  const removeEntry = useCallback(async (id: string) => {
    await db.deleteWeightEntry(id);
    setEntries((prev) => prev.filter((e) => e.id !== id));
  }, []);

  return { entries, addEntry, removeEntry };
}
