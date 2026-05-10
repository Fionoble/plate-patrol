import { openDB, type IDBPDatabase } from 'idb';
import type { UserProfile, MealLog, FoodEntry, NutritionGoals, StarredFood, WeightEntry } from './types';

const DB_NAME = 'nutrition-tracker';
const DB_VERSION = 1;

let dbPromise: Promise<IDBPDatabase> | null = null;

function getDB() {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('profile')) {
          db.createObjectStore('profile', { keyPath: 'name' });
        }
        if (!db.objectStoreNames.contains('nutritionLogs')) {
          const store = db.createObjectStore('nutritionLogs', { keyPath: 'id' });
          store.createIndex('by-date', 'date');
        }
        if (!db.objectStoreNames.contains('foods')) {
          const store = db.createObjectStore('foods', { keyPath: 'id' });
          store.createIndex('by-barcode', 'barcode');
        }
        if (!db.objectStoreNames.contains('nutritionGoals')) {
          db.createObjectStore('nutritionGoals', { keyPath: 'date' });
        }
        if (!db.objectStoreNames.contains('starredFoods')) {
          const store = db.createObjectStore('starredFoods', { keyPath: 'id' });
          store.createIndex('by-name', 'name');
        }
        if (!db.objectStoreNames.contains('weightHistory')) {
          const store = db.createObjectStore('weightHistory', { keyPath: 'id' });
          store.createIndex('by-date', 'date');
        }
      },
    });
  }
  return dbPromise;
}

// Profile
export async function getProfile(): Promise<UserProfile | undefined> {
  const db = await getDB();
  const all = await db.getAll('profile');
  return all[0];
}

export async function saveProfile(profile: UserProfile): Promise<void> {
  const db = await getDB();
  await db.put('profile', profile);
}

// Nutrition Logs
export async function saveMealLog(meal: MealLog): Promise<void> {
  const db = await getDB();
  await db.put('nutritionLogs', meal);
}

export async function getMealLogsForDate(date: string): Promise<MealLog[]> {
  const db = await getDB();
  const all = await db.getAllFromIndex('nutritionLogs', 'by-date', date);
  return all.sort((a, b) => a.timestamp - b.timestamp);
}

export async function deleteMealLog(id: string): Promise<void> {
  const db = await getDB();
  await db.delete('nutritionLogs', id);
}

// Nutrition Goals
export async function saveNutritionGoals(date: string, goals: NutritionGoals): Promise<void> {
  const db = await getDB();
  await db.put('nutritionGoals', { date, ...goals });
}

export async function getNutritionGoals(date: string): Promise<NutritionGoals | undefined> {
  const db = await getDB();
  const result = await db.get('nutritionGoals', date);
  if (result) {
    const { date: _, ...goals } = result;
    return goals as NutritionGoals;
  }
  const all = await db.getAll('nutritionGoals');
  if (all.length === 0) return undefined;
  const sorted = all.sort((a, b) => b.date.localeCompare(a.date));
  const { date: _, ...goals } = sorted[0];
  return goals as NutritionGoals;
}

// Food Cache
export async function saveFoodCache(food: FoodEntry): Promise<void> {
  const db = await getDB();
  await db.put('foods', food);
}

export async function getFoodByBarcode(barcode: string): Promise<FoodEntry | undefined> {
  const db = await getDB();
  const results = await db.getAllFromIndex('foods', 'by-barcode', barcode);
  return results[0];
}

// Starred Foods
export async function getStarredFoods(): Promise<StarredFood[]> {
  const db = await getDB();
  return db.getAll('starredFoods');
}

export async function starFood(food: FoodEntry): Promise<StarredFood> {
  const db = await getDB();
  const starred: StarredFood = { ...food, starredAt: Date.now() };
  await db.put('starredFoods', starred);
  return starred;
}

export async function unstarFood(id: string): Promise<void> {
  const db = await getDB();
  await db.delete('starredFoods', id);
}

// Recent meal logs
export async function getRecentMealLogs(days = 90): Promise<MealLog[]> {
  const db = await getDB();
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);
  const cutoffDate = cutoff.toISOString().slice(0, 10);
  const all = await db.getAll('nutritionLogs');
  return all.filter((m: MealLog) => m.date >= cutoffDate);
}

// Weight History
export async function saveWeightEntry(entry: WeightEntry): Promise<void> {
  const db = await getDB();
  await db.put('weightHistory', entry);
}

export async function getWeightHistory(): Promise<WeightEntry[]> {
  const db = await getDB();
  const all = await db.getAll('weightHistory');
  return all.sort((a: WeightEntry, b: WeightEntry) => b.date.localeCompare(a.date));
}

export async function deleteWeightEntry(id: string): Promise<void> {
  const db = await getDB();
  await db.delete('weightHistory', id);
}

// Export / Import
const STORE_NAMES = ['profile', 'nutritionLogs', 'foods', 'nutritionGoals', 'starredFoods', 'weightHistory'] as const;

export async function exportAllData(): Promise<string> {
  const db = await getDB();
  const data: Record<string, any> = {};
  for (const store of STORE_NAMES) {
    data[store] = await db.getAll(store);
  }
  data._localStorage = {
    nutrition_ai_key: localStorage.getItem('nutrition_ai_key'),
    nutrition_ai_provider: localStorage.getItem('nutrition_ai_provider'),
  };
  return JSON.stringify(data, null, 2);
}

export async function importAllData(json: string): Promise<void> {
  const data = JSON.parse(json);
  const db = await getDB();
  for (const store of STORE_NAMES) {
    if (!Array.isArray(data[store])) continue;
    const tx = db.transaction(store, 'readwrite');
    await tx.store.clear();
    for (const item of data[store]) {
      await tx.store.put(item);
    }
    await tx.done;
  }
  if (data._localStorage) {
    if (data._localStorage.nutrition_ai_key) localStorage.setItem('nutrition_ai_key', data._localStorage.nutrition_ai_key);
    if (data._localStorage.nutrition_ai_provider) localStorage.setItem('nutrition_ai_provider', data._localStorage.nutrition_ai_provider);
  }
}
