"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { mealList, type MealCategory } from "./data";
import {
  getLocalDate,
  STORAGE_KEYS,
  useIsClient,
  useLocalDate,
  useStoredState,
  type ExerciseEntry,
  type FoodEntry,
  type FoodQuickLogDetail,
  type ReadinessEntry,
} from "./events";

export type { ExerciseEntry, FoodEntry, ReadinessEntry };

const EMPTY_FOODS: FoodEntry[] = [];
const EMPTY_EXERCISES: ExerciseEntry[] = [];
const EMPTY_READINESS: ReadinessEntry[] = [];

type DeletedItem =
  | { kind: "food"; entry: FoodEntry; label: string }
  | { kind: "exercise"; entry: ExerciseEntry; label: string }
  | { kind: "readiness"; entry: ReadinessEntry; label: string };

export function ExerciseLogLink({ name, work }: { name: string; work: string }) {
  return (
    <a
      className="exercise-log-button"
      href="#exercise-logger"
      onClick={(event) => {
        event.preventDefault();
        window.dispatchEvent(new CustomEvent("bahar-exercise-select", { detail: { name, work } }));
      }}
    >
      + Log this exercise
    </a>
  );
}

export default function Tracker() {
  const ready = useIsClient();
  const localDate = useLocalDate();
  const [foods, setFoods] = useStoredState<FoodEntry[]>(STORAGE_KEYS.food, EMPTY_FOODS);
  const [exercises, setExercises] = useStoredState<ExerciseEntry[]>(STORAGE_KEYS.exercise, EMPTY_EXERCISES);
  const [readiness, setReadiness] = useStoredState<ReadinessEntry[]>(STORAGE_KEYS.readiness, EMPTY_READINESS);
  const [exerciseName, setExerciseName] = useState("");
  const [foodStatus, setFoodStatus] = useState<{ tone: "ok" | "err"; text: string } | null>(null);
  const [exerciseStatus, setExerciseStatus] = useState<{ tone: "ok" | "err"; text: string } | null>(null);
  const [readinessStatus, setReadinessStatus] = useState<{ tone: "ok" | "err"; text: string } | null>(null);
  const [deletedItem, setDeletedItem] = useState<DeletedItem | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [filterTodayOnly, setFilterTodayOnly] = useState(false);
  const [backupMessage, setBackupMessage] = useState<{ tone: "ok" | "err"; text: string } | null>(null);

  const exerciseForm = useRef<HTMLFormElement>(null);
  const foodForm = useRef<HTMLFormElement>(null);
  const readinessForm = useRef<HTMLFormElement>(null);
  const importInputRef = useRef<HTMLInputElement>(null);

  const previous = exercises
    .filter((x) => x.exercise.trim().toLowerCase() === exerciseName.trim().toLowerCase())
    .sort((a, b) => b.date.localeCompare(a.date))[0];

  useEffect(() => {
    const select = (event: Event) => {
      const { name, work } = (event as CustomEvent<{ name: string; work: string }>).detail;
      const form = exerciseForm.current;
      if (!form) return;
      const field = (key: string) => form.elements.namedItem(key) as HTMLInputElement;
      form.reset();
      field("date").value = getLocalDate();
      setExerciseName(name);
      setExerciseStatus(null);
      const planned = work.match(/^(\d+)\s*[×x]\s*(\d+)(?:[–-](\d+))?\s*(?:\/side)?$/i);
      if (planned) {
        field("sets").value = planned[1];
        field("reps").value = planned[2];
      }
      // Actual weight and effort must be entered by the user, not assumed.
      field("exercise").focus();
      document.getElementById("exercise-logger")?.scrollIntoView({ block: "start" });
    };
    window.addEventListener("bahar-exercise-select", select);
    return () => window.removeEventListener("bahar-exercise-select", select);
  }, []);

  useEffect(() => {
    const onQuickFood = (event: Event) => {
      const detail = (event as CustomEvent<FoodQuickLogDetail>).detail;
      const dateStr = getLocalDate();
      const nextEntry: FoodEntry = {
        id: crypto.randomUUID(),
        date: dateStr,
        meal: detail.meal,
        food: detail.food,
        calories: detail.calories,
        protein: detail.protein,
      };
      setFoods((current) => [nextEntry, ...current]);
      setDeletedItem(null);
      setFoodStatus({
        tone: "ok",
        text: `Added ${detail.food} (${detail.calories} cal, ${detail.protein}g protein)${detail.source ? ` from ${detail.source}` : ""}.`,
      });
    };
    window.addEventListener("bahar-food-quick-log", onQuickFood);
    return () => window.removeEventListener("bahar-food-quick-log", onQuickFood);
  }, [setFoods]);

  const totals = useMemo(
    () =>
      foods
        .filter((x) => x.date === localDate)
        .reduce(
          (a, x) => ({
            calories: a.calories + x.calories,
            protein: a.protein + x.protein,
          }),
          { calories: 0, protein: 0 },
        ),
    [foods, localDate],
  );

  const quickRepeatMeals = useMemo(() => {
    const seen = new Set<string>();
    const items: Array<{ meal: MealCategory; food: string; calories: number; protein: number; tag: string }> = [];

    for (const entry of foods) {
      const key = entry.food.trim().toLowerCase();
      if (!key || seen.has(key)) continue;
      seen.add(key);
      items.push({
        meal: (entry.meal as MealCategory) || "Breakfast",
        food: entry.food,
        calories: entry.calories,
        protein: entry.protein,
        tag: "Recent",
      });
      if (items.length >= 3) break;
    }

    for (const recipe of mealList) {
      const key = recipe.name.trim().toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      items.push({
        meal: recipe.defaultMeal,
        food: recipe.name,
        calories: recipe.cal,
        protein: recipe.p,
        tag: "Staple",
      });
      if (items.length >= 5) break;
    }
    return items;
  }, [foods]);

  function addFood(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const dateVal = String(data.get("date") || "").trim() || getLocalDate();
    const mealVal = String(data.get("meal") || "Breakfast");
    const foodVal = String(data.get("food") || "").trim();
    const calRaw = String(data.get("calories") || "").trim();
    const proteinRaw = String(data.get("protein") || "").trim();
    const calories = Number(calRaw);
    const protein = Number(proteinRaw);

    if (
      !foodVal ||
      calRaw === "" ||
      Number.isNaN(calories) ||
      calories < 0 ||
      proteinRaw === "" ||
      Number.isNaN(protein) ||
      protein < 0
    ) {
      setFoodStatus({
        tone: "err",
        text: "Enter a food or meal name plus calories and protein (0 or more) before saving.",
      });
      return;
    }

    setFoods((current) => [
      { id: crypto.randomUUID(), date: dateVal, meal: mealVal, food: foodVal, calories, protein },
      ...current,
    ]);
    form.reset();
    const dateInput = form.elements.namedItem("date") as HTMLInputElement | null;
    if (dateInput) dateInput.value = getLocalDate();
    setDeletedItem(null);
    setFoodStatus({ tone: "ok", text: `Saved ${foodVal} (${calories} cal, ${protein}g protein).` });
  }

  function quickAddFood(item: { meal: MealCategory; food: string; calories: number; protein: number }) {
    const dateVal = getLocalDate();
    setFoods((current) => [
      { id: crypto.randomUUID(), date: dateVal, meal: item.meal, food: item.food, calories: item.calories, protein: item.protein },
      ...current,
    ]);
    setDeletedItem(null);
    setFoodStatus({ tone: "ok", text: `Quick-logged ${item.food} (${item.calories} cal, ${item.protein}g protein).` });
  }

  function addExercise(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const dateVal = String(data.get("date") || "").trim() || getLocalDate();
    const name = String(data.get("exercise") || "").trim();
    const setsRaw = String(data.get("sets") || "").trim();
    const repsRaw = String(data.get("reps") || "").trim();
    const weightRaw = String(data.get("weight") || "").trim();
    const rpeRaw = String(data.get("rpe") || "").trim();
    const sets = Number(setsRaw);
    const reps = Number(repsRaw);
    const weight = Number(weightRaw);
    const rpe = Number(rpeRaw);

    if (
      !name ||
      setsRaw === "" ||
      Number.isNaN(sets) ||
      sets < 1 ||
      repsRaw === "" ||
      Number.isNaN(reps) ||
      reps < 1 ||
      weightRaw === "" ||
      Number.isNaN(weight) ||
      weight < 0 ||
      rpeRaw === "" ||
      Number.isNaN(rpe) ||
      rpe < 1 ||
      rpe > 10
    ) {
      setExerciseStatus({
        tone: "err",
        text: "Enter an exercise name, sets (1+), reps (1+), weight (0+), and RPE (1–10).",
      });
      return;
    }

    setExercises((current) => [
      {
        id: crypto.randomUUID(),
        date: dateVal,
        exercise: name,
        sets,
        reps,
        weight,
        rpe,
        notes: String(data.get("notes") || "").trim(),
      },
      ...current,
    ]);
    form.reset();
    const dateInput = form.elements.namedItem("date") as HTMLInputElement | null;
    if (dateInput) dateInput.value = getLocalDate();
    setExerciseName("");
    setDeletedItem(null);
    setExerciseStatus({ tone: "ok", text: `Added ${name} (${sets} × ${reps} · ${weight} lb) to your exercise history.` });
  }

  function addReadiness(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const dateVal = String(data.get("date") || "").trim() || getLocalDate();
    const sleepRaw = String(data.get("sleep") || "").trim();
    const stressRaw = String(data.get("stress") || "").trim();
    const energyRaw = String(data.get("energy") || "").trim();
    const sorenessRaw = String(data.get("soreness") || "").trim();
    const painRaw = String(data.get("pain") || "").trim();

    const sleep = Number(sleepRaw);
    const stress = Number(stressRaw);
    const energy = Number(energyRaw);
    const soreness = Number(sorenessRaw);
    const pain = Number(painRaw);

    if (
      sleepRaw === "" ||
      Number.isNaN(sleep) ||
      sleep < 0 ||
      sleep > 24 ||
      stressRaw === "" ||
      Number.isNaN(stress) ||
      stress < 0 ||
      stress > 10 ||
      energyRaw === "" ||
      Number.isNaN(energy) ||
      energy < 0 ||
      energy > 10 ||
      sorenessRaw === "" ||
      Number.isNaN(soreness) ||
      soreness < 0 ||
      soreness > 10 ||
      painRaw === "" ||
      Number.isNaN(pain) ||
      pain < 0 ||
      pain > 10
    ) {
      setReadinessStatus({
        tone: "err",
        text: "Complete sleep (0–24h) and 0–10 ratings for stress, energy, soreness, and highest pain.",
      });
      return;
    }

    const guidance =
      pain >= 5
        ? "Pain 5+ recorded — stop exercise and rest."
        : pain >= 3
          ? "Pain 3–4 recorded — reduce load, range, or substitute."
          : "Pain 0–2 — cleared to continue as planned.";

    setReadiness((current) => [
      {
        id: crypto.randomUUID(),
        date: dateVal,
        sleep,
        stress,
        energy,
        soreness,
        pain,
        hydration: String(data.get("hydration") || "Good"),
        notes: String(data.get("notes") || "").trim(),
      },
      ...current,
    ]);
    form.reset();
    const dateInput = form.elements.namedItem("date") as HTMLInputElement | null;
    if (dateInput) dateInput.value = getLocalDate();
    setDeletedItem(null);
    setReadinessStatus({ tone: "ok", text: `Saved ${dateVal} readiness. ${guidance}` });
  }

  function undoDelete() {
    if (!deletedItem) return;
    if (deletedItem.kind === "food") {
      setFoods((current) => [deletedItem.entry, ...current]);
      setFoodStatus({ tone: "ok", text: `Restored ${deletedItem.label}.` });
    } else if (deletedItem.kind === "exercise") {
      setExercises((current) => [deletedItem.entry, ...current]);
      setExerciseStatus({ tone: "ok", text: `Restored ${deletedItem.label}.` });
    } else {
      setReadiness((current) => [deletedItem.entry, ...current]);
      setReadinessStatus({ tone: "ok", text: `Restored ${deletedItem.label}.` });
    }
    setDeletedItem(null);
  }

  function exportBackupJson() {
    const payload = {
      exportedAt: new Date().toISOString(),
      app: "Bahar Fitness & Nutrition Agent",
      foods,
      exercises,
      readiness,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `bahar-fitness-logs-${getLocalDate()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setBackupMessage({
      tone: "ok",
      text: `Exported ${foods.length} food, ${exercises.length} exercise, and ${readiness.length} readiness entries.`,
    });
  }

  async function importBackupJson(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as {
        foods?: unknown;
        exercises?: unknown;
        readiness?: unknown;
      };
      if (!Array.isArray(parsed.foods) || !Array.isArray(parsed.exercises) || !Array.isArray(parsed.readiness)) {
        setBackupMessage({
          tone: "err",
          text: "Invalid backup file: expected JSON with foods, exercises, and readiness arrays.",
        });
        return;
      }
      setFoods(parsed.foods as FoodEntry[]);
      setExercises(parsed.exercises as ExerciseEntry[]);
      setReadiness(parsed.readiness as ReadinessEntry[]);
      setBackupMessage({
        tone: "ok",
        text: `Restored ${parsed.foods.length} food, ${parsed.exercises.length} exercise, and ${parsed.readiness.length} readiness entries.`,
      });
    } catch {
      setBackupMessage({
        tone: "err",
        text: "Could not read that file as valid JSON backup.",
      });
    }
  }

  const visibleFoods = filterTodayOnly ? foods.filter((x) => x.date === localDate) : foods;
  const visibleExercises = filterTodayOnly ? exercises.filter((x) => x.date === localDate) : exercises;

  return (
    <section className="tracker section" id="log">
      <div className="section-heading">
        <div>
          <p className="eyebrow">DAILY TRACKER</p>
          <h2>Log food and training</h2>
        </div>
        <div className="tracker-head-controls">
          <p>Your entries save privately in this browser on this device.</p>
          <div className="tracker-control-row">
            <div className="filter-pills" role="group" aria-label="Filter logged entries">
              <button type="button" aria-pressed={!filterTodayOnly} onClick={() => setFilterTodayOnly(false)}>
                All entries
              </button>
              <button type="button" aria-pressed={filterTodayOnly} onClick={() => setFilterTodayOnly(true)}>
                Today only
              </button>
            </div>
            <div className="backup-controls" role="group" aria-label="Backup and restore local logs">
              <button type="button" onClick={exportBackupJson}>
                Export JSON
              </button>
              <button type="button" onClick={() => importInputRef.current?.click()}>
                Import JSON
              </button>
              <input
                ref={importInputRef}
                type="file"
                accept="application/json,.json"
                aria-label="Choose JSON backup file to import"
                className="sr-only-input"
                onChange={importBackupJson}
              />
            </div>
          </div>
          {backupMessage && (
            <p
              className={`inline-feedback ${backupMessage.tone === "err" ? "error" : "success"}`}
              role={backupMessage.tone === "err" ? "alert" : "status"}
              aria-live="polite"
            >
              {backupMessage.text}
            </p>
          )}
        </div>
      </div>

      {deletedItem && (
        <div className="undo-banner" role="status" aria-live="polite">
          <span>
            Removed <strong>{deletedItem.label}</strong>.
          </span>
          <button type="button" onClick={undoDelete}>
            Undo
          </button>
        </div>
      )}

      <div className="today-summary">
        <div>
          <span>Today&apos;s calories</span>
          <strong>{totals.calories.toLocaleString()}</strong>
          <small>of 1,600–1,700</small>
        </div>
        <div>
          <span>Today&apos;s protein</span>
          <strong>{totals.protein} g</strong>
          <small>of 130–140 g</small>
        </div>
        <div>
          <span>Exercises logged</span>
          <strong>{exercises.filter((x) => x.date === localDate).length}</strong>
          <small>today</small>
        </div>
      </div>

      <div className="logger-grid">
        <article className="logger-card readiness-logger" id="readiness">
          <div className="logger-title">
            <span>✓</span>
            <div>
              <p className="eyebrow">BEFORE TRAINING</p>
              <h3>Log readiness</h3>
            </div>
          </div>
          <form ref={readinessForm} onSubmit={addReadiness} className="log-form readiness-form" noValidate>
            <label>
              Date
              <input name="date" type="date" defaultValue={localDate} required />
            </label>
            <label>
              Sleep (hours)
              <input name="sleep" type="number" min="0" max="24" step="0.5" placeholder="7" required />
            </label>
            <label>
              Stress (0–10)
              <input name="stress" type="number" min="0" max="10" placeholder="4" required />
            </label>
            <label>
              Energy (0–10)
              <input name="energy" type="number" min="0" max="10" placeholder="7" required />
            </label>
            <label>
              Soreness (0–10)
              <input name="soreness" type="number" min="0" max="10" placeholder="2" required />
            </label>
            <label>
              Highest pain (0–10)
              <input name="pain" type="number" min="0" max="10" placeholder="0" required />
            </label>
            <div className="field-group hydration-group">
              <span className="field-label" id="hydration-label">Hydration</span>
              <div className="pill-radio-group" role="radiogroup" aria-labelledby="hydration-label">
                {(["Good", "Okay", "Low"] as const).map((level, idx) => (
                  <label key={level} className="pill-radio">
                    <input type="radio" name="hydration" value={level} defaultChecked={idx === 0} />
                    <span>{level}</span>
                  </label>
                ))}
              </div>
            </div>
            <label className="wide">
              Pain area, illness, or notes
              <input name="notes" placeholder="Neck 0/10, wrist 1/10, no red flags" />
            </label>
            <button type="submit" disabled={!ready}>
              Save readiness
            </button>
            {readinessStatus && (
              <p
                className={`wide form-status ${readinessStatus.tone}`}
                role={readinessStatus.tone === "err" ? "alert" : "status"}
                aria-live="polite"
              >
                {readinessStatus.text}
              </p>
            )}
          </form>
          <p className="readiness-rule">
            <b>0–2:</b> continue if stable · <b>3–4:</b> reduce load, range or exercise ·{" "}
            <b>5+ or sharp/radiating/worsening:</b> stop
          </p>
          <div className="entries">
            {readiness.length === 0 ? (
              <p className="empty">Your readiness checks will appear here. Rate sleep and pain before your first set.</p>
            ) : (
              readiness.slice(0, 6).map((x) => (
                <div className="entry" key={x.id}>
                  <div>
                    <strong>{x.date} readiness</strong>
                    <small>
                      Sleep {x.sleep}h · Stress {x.stress}/10 · Energy {x.energy}/10 · Soreness {x.soreness}/10 · Pain{" "}
                      {x.pain}/10 · Hydration {x.hydration}
                      {x.notes ? ` · ${x.notes}` : ""}
                    </small>
                  </div>
                  <button
                    type="button"
                    aria-label={`Delete readiness for ${x.date}`}
                    onClick={() => {
                      setReadiness((v) => v.filter((i) => i.id !== x.id));
                      setDeletedItem({ kind: "readiness", entry: x, label: `${x.date} readiness` });
                    }}
                  >
                    ×
                  </button>
                </div>
              ))
            )}
          </div>
        </article>

        <article className="logger-card" id="food-logger">
          <div className="logger-title">
            <span>01</span>
            <div>
              <p className="eyebrow">NUTRITION</p>
              <h3>Add food</h3>
            </div>
          </div>

          <div className="quick-repeat-block" aria-label="One-tap repeat meals">
            <span className="quick-repeat-label">1-TAP REPEAT OR STAPLE MEALS</span>
            <div className="quick-repeat-chips">
              {quickRepeatMeals.map((item) => (
                <button
                  key={`${item.tag}-${item.food}`}
                  type="button"
                  onClick={() => quickAddFood(item)}
                  title={`Log ${item.food} (${item.calories} cal, ${item.protein}g protein)`}
                >
                  <span>+ {item.food}</span>
                  <small>
                    {item.calories} cal · {item.protein}g P
                  </small>
                </button>
              ))}
            </div>
          </div>

          <form ref={foodForm} onSubmit={addFood} className="log-form" noValidate>
            <label>
              Date
              <input name="date" type="date" defaultValue={localDate} required />
            </label>
            <div className="field-group wide">
              <span className="field-label" id="meal-label">Meal</span>
              <div className="pill-radio-group" role="radiogroup" aria-labelledby="meal-label">
                {(["Breakfast", "Lunch", "Dinner", "Snack", "Dessert"] as const).map((mealOption, idx) => (
                  <label key={mealOption} className="pill-radio">
                    <input type="radio" name="meal" value={mealOption} defaultChecked={idx === 0} />
                    <span>{mealOption}</span>
                  </label>
                ))}
              </div>
            </div>
            <label className="wide">
              Food or meal
              <input name="food" placeholder="Chicken quinoa bowl" required />
            </label>
            <label>
              Calories
              <input name="calories" type="number" min="0" inputMode="numeric" placeholder="430" required />
            </label>
            <label>
              Protein (g)
              <input name="protein" type="number" min="0" inputMode="numeric" placeholder="36" required />
            </label>
            <button type="submit" disabled={!ready}>
              Add food
            </button>
            {foodStatus && (
              <p
                className={`wide form-status ${foodStatus.tone}`}
                role={foodStatus.tone === "err" ? "alert" : "status"}
                aria-live="polite"
              >
                {foodStatus.text}
              </p>
            )}
          </form>

          <div className="entries">
            {visibleFoods.length === 0 ? (
              <p className="empty">
                {filterTodayOnly
                  ? "No food entries logged for today yet. Tap a staple meal above or enter a meal."
                  : "Your food entries will appear here."}
              </p>
            ) : (
              visibleFoods.slice(0, 8).map((x) => (
                <div className="entry" key={x.id}>
                  <div>
                    <strong>{x.food}</strong>
                    <small>
                      {x.date} · {x.meal} · {x.calories} cal · {x.protein}g protein
                    </small>
                  </div>
                  <button
                    type="button"
                    aria-label={`Delete ${x.food}`}
                    onClick={() => {
                      setFoods((v) => v.filter((i) => i.id !== x.id));
                      setDeletedItem({ kind: "food", entry: x, label: x.food });
                    }}
                  >
                    ×
                  </button>
                </div>
              ))
            )}
          </div>
        </article>

        <article className="logger-card" id="exercise-logger">
          <div className="logger-title">
            <span>02</span>
            <div>
              <p className="eyebrow">TRAINING</p>
              <h3>Add exercise</h3>
            </div>
          </div>
          <form ref={exerciseForm} onSubmit={addExercise} className="log-form" noValidate>
            <label>
              Date
              <input name="date" type="date" defaultValue={localDate} required />
            </label>
            <label className="wide">
              Exercise
              <input
                name="exercise"
                value={exerciseName}
                onChange={(e) => {
                  setExerciseName(e.target.value);
                  setExerciseStatus(null);
                }}
                placeholder="Matrix chest press"
                required
              />
            </label>
            {previous && (
              <p className="wide readiness-rule">
                Last recorded ({previous.date}): {previous.sets} × {previous.reps} · {previous.weight} lb · RPE{" "}
                {previous.rpe}. Use as a reference, not an automatic increase.
              </p>
            )}
            <label>
              Sets
              <input name="sets" type="number" min="1" inputMode="numeric" placeholder="3" required />
            </label>
            <label>
              Reps
              <input name="reps" type="number" min="1" inputMode="numeric" placeholder="10" required />
            </label>
            <label>
              Weight (lb)
              <input name="weight" type="number" min="0" step="0.5" inputMode="decimal" placeholder="20" required />
            </label>
            <label>
              RPE
              <input name="rpe" type="number" min="1" max="10" step="0.5" inputMode="decimal" placeholder="7" required />
            </label>
            <label className="wide">
              Notes
              <input name="notes" placeholder="Smooth reps, no pain" />
            </label>
            <button type="submit" disabled={!ready}>
              Add exercise
            </button>
            {exerciseStatus && (
              <p
                className={`wide form-status ${exerciseStatus.tone}`}
                role={exerciseStatus.tone === "err" ? "alert" : "status"}
                aria-live="polite"
              >
                {exerciseStatus.text}
              </p>
            )}
          </form>
          <div className="entries">
            {visibleExercises.length === 0 ? (
              <p className="empty">
                {filterTodayOnly
                  ? "No exercises logged for today yet. Tap “+ Log this exercise” on any workout card."
                  : "Your exercise entries will appear here."}
              </p>
            ) : (
              visibleExercises.slice(0, showHistory ? undefined : 8).map((x) => (
                <div className="entry exercise-entry" key={x.id}>
                  <div>
                    <strong>{x.exercise}</strong>
                    <small>
                      {x.date} · {x.sets} × {x.reps} · {x.weight} lb · RPE {x.rpe}
                      {x.notes ? ` · ${x.notes}` : ""}
                    </small>
                  </div>
                  <button
                    type="button"
                    aria-label={`Delete ${x.exercise}`}
                    onClick={() => {
                      setExercises((v) => v.filter((i) => i.id !== x.id));
                      setDeletedItem({ kind: "exercise", entry: x, label: x.exercise });
                    }}
                  >
                    ×
                  </button>
                </div>
              ))
            )}
          </div>
          {visibleExercises.length > 8 && (
            <button type="button" className="history-toggle" onClick={() => setShowHistory((v) => !v)}>
              {showHistory ? "Show recent entries" : `Show all exercise history (${visibleExercises.length})`}
            </button>
          )}
        </article>
      </div>
    </section>
  );
}
