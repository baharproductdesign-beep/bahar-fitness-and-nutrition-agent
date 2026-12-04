import { useCallback, useSyncExternalStore } from "react";
import type { GroceryAddition, MealCategory } from "./data";

export const STORAGE_KEYS = {
  food: "bahar-food-log",
  exercise: "bahar-exercise-log",
  readiness: "bahar-readiness-log",
  weekChecks: "bahar-week-checks",
  groceryChecks: "bahar-grocery-checks",
  groceryCustom: "bahar-grocery-custom",
  weeklyReview: "bahar-weekly-review",
} as const;

export type FoodEntry = {
  id: string;
  date: string;
  meal: string;
  food: string;
  calories: number;
  protein: number;
};

export type ExerciseEntry = {
  id: string;
  date: string;
  exercise: string;
  sets: number;
  reps: number;
  weight: number;
  rpe: number;
  notes: string;
};

export type ReadinessEntry = {
  id: string;
  date: string;
  sleep: number;
  stress: number;
  energy: number;
  soreness: number;
  pain: number;
  hydration: string;
  notes: string;
};

export type CustomGroceryItem = GroceryAddition & {
  id: string;
};

export type FoodQuickLogDetail = {
  meal: MealCategory;
  food: string;
  calories: number;
  protein: number;
  source?: string;
};

export type GroceryAddDetail = {
  items: GroceryAddition[];
  source: string;
};

export function getLocalDate(): string {
  const date = new Date();
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

const snapshotCache = new Map<string, { raw: string | null; value: unknown }>();
const STORAGE_SYNC_EVENT = "bahar-storage-sync";

function getStorageSnapshot<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(key);
  } catch {
    return fallback;
  }
  const cached = snapshotCache.get(key);
  if (cached && cached.raw === raw) {
    return cached.value as T;
  }
  if (!raw) {
    snapshotCache.set(key, { raw, value: fallback });
    return fallback;
  }
  try {
    const parsed = JSON.parse(raw) as T;
    snapshotCache.set(key, { raw, value: parsed });
    return parsed;
  } catch {
    snapshotCache.set(key, { raw, value: fallback });
    return fallback;
  }
}

function writeStorageAndNotify<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(value);
    window.localStorage.setItem(key, raw);
    snapshotCache.set(key, { raw, value });
  } catch {
    // Ignore storage quota or private-browsing failures without crashing UI.
  }
  window.dispatchEvent(new CustomEvent<{ key: string }>(STORAGE_SYNC_EVENT, { detail: { key } }));
}

export function useStoredState<T>(key: string, fallback: T): [T, (updater: T | ((prev: T) => T)) => void] {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const onStorage = (event: StorageEvent) => {
        if (!event.key || event.key === key) onStoreChange();
      };
      const onSync = (event: Event) => {
        const detail = (event as CustomEvent<{ key?: string }>).detail;
        if (!detail?.key || detail.key === key) onStoreChange();
      };
      window.addEventListener("storage", onStorage);
      window.addEventListener(STORAGE_SYNC_EVENT, onSync);
      return () => {
        window.removeEventListener("storage", onStorage);
        window.removeEventListener(STORAGE_SYNC_EVENT, onSync);
      };
    },
    [key],
  );

  const value = useSyncExternalStore(
    subscribe,
    () => getStorageSnapshot(key, fallback),
    () => fallback,
  );

  const setValue = useCallback(
    (updater: T | ((prev: T) => T)) => {
      const current = getStorageSnapshot(key, fallback);
      const next = typeof updater === "function" ? (updater as (prev: T) => T)(current) : updater;
      writeStorageAndNotify(key, next);
    },
    [key, fallback],
  );

  return [value, setValue];
}

const noopSubscribe = () => () => {};

export function useIsClient(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

export function useLocalDate(): string {
  const subscribe = useCallback((onStoreChange: () => void) => {
    const timer = window.setInterval(onStoreChange, 30_000);
    window.addEventListener("visibilitychange", onStoreChange);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("visibilitychange", onStoreChange);
    };
  }, []);

  return useSyncExternalStore(subscribe, getLocalDate, () => "");
}

export function useOfflineStatus(): boolean {
  const subscribe = useCallback((onStoreChange: () => void) => {
    window.addEventListener("online", onStoreChange);
    window.addEventListener("offline", onStoreChange);
    return () => {
      window.removeEventListener("online", onStoreChange);
      window.removeEventListener("offline", onStoreChange);
    };
  }, []);

  return useSyncExternalStore(
    subscribe,
    () => !navigator.onLine,
    () => false,
  );
}

export function dispatchFoodQuickLog(detail: FoodQuickLogDetail): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<FoodQuickLogDetail>("bahar-food-quick-log", { detail }));
}

export function dispatchGroceryAdd(detail: GroceryAddDetail): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<GroceryAddDetail>("bahar-grocery-add", { detail }));
}
