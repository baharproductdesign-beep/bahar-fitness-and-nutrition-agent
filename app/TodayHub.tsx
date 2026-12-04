"use client";

import { useMemo, useState } from "react";
import { days, macroTargets, workouts, type PlannedFoodItem } from "./data";
import {
  dispatchFoodQuickLog,
  STORAGE_KEYS,
  useIsClient,
  useLocalDate,
  useStoredState,
  type ExerciseEntry,
  type FoodEntry,
  type ReadinessEntry,
} from "./events";

const EMPTY_FOODS: FoodEntry[] = [];
const EMPTY_EXERCISES: ExerciseEntry[] = [];
const EMPTY_READINESS: ReadinessEntry[] = [];

function getReadinessBand(pain: number): { label: string; tone: "ok" | "caution" | "stop"; rule: string } {
  if (pain >= 5) {
    return { label: "5+ · Stop", tone: "stop", rule: "Stop exercise and prioritize rest or clinical guidance." };
  }
  if (pain >= 3) {
    return { label: "3–4 · Reduce", tone: "caution", rule: "Reduce load, range, or substitute a gentler option." };
  }
  return { label: "0–2 · Continue", tone: "ok", rule: "Continue with steady posture and 2–4 reps in reserve." };
}

export default function TodayHub() {
  const isClient = useIsClient();
  const localDate = useLocalDate();
  const [selectedWeekdayOverride, setSelectedWeekdayOverride] = useState<number | null>(null);
  const [foods] = useStoredState<FoodEntry[]>(STORAGE_KEYS.food, EMPTY_FOODS);
  const [exercises] = useStoredState<ExerciseEntry[]>(STORAGE_KEYS.exercise, EMPTY_EXERCISES);
  const [readiness] = useStoredState<ReadinessEntry[]>(STORAGE_KEYS.readiness, EMPTY_READINESS);
  const [justLogged, setJustLogged] = useState("");

  const selectedWeekday = selectedWeekdayOverride ?? (isClient ? new Date().getDay() : 4);

  const activePlan = useMemo(
    () => days.find((d) => d.weekdayIndex === selectedWeekday) ?? days[0],
    [selectedWeekday],
  );

  const activeWorkout = useMemo(
    () => workouts.find((w) => w.weekdayIndex === selectedWeekday) ?? workouts[0],
    [selectedWeekday],
  );

  const todayFoods = useMemo(
    () => (localDate ? foods.filter((item) => item.date === localDate) : []),
    [foods, localDate],
  );
  const todayExercises = useMemo(
    () => (localDate ? exercises.filter((item) => item.date === localDate) : []),
    [exercises, localDate],
  );
  const todayReadiness = useMemo(
    () => (localDate ? readiness.find((item) => item.date === localDate) : undefined),
    [readiness, localDate],
  );

  const totals = useMemo(
    () =>
      todayFoods.reduce(
        (acc, item) => ({
          calories: acc.calories + item.calories,
          protein: acc.protein + item.protein,
        }),
        { calories: 0, protein: 0 },
      ),
    [todayFoods],
  );

  const loggedFoodNames = useMemo(
    () => new Set(todayFoods.map((item) => item.food.trim().toLowerCase())),
    [todayFoods],
  );

  const nextMeal = useMemo(
    () => activePlan.foods.find((item) => !loggedFoodNames.has(item.food.trim().toLowerCase())),
    [activePlan, loggedFoodNames],
  );

  const nextAction = useMemo(() => {
    if (!todayReadiness) {
      return {
        badge: "STEP 1 · SAFETY CHECK",
        title: "Log readiness before your workout",
        detail: "Check sleep, energy, soreness, and pain (0–2, 3–4, or 5+) to set today’s load.",
        href: "#readiness",
        cta: "Log readiness now ↓",
      };
    }
    const band = getReadinessBand(todayReadiness.pain);
    if (band.tone === "stop") {
      return {
        badge: "READINESS · 5+ STOP",
        title: "Pause training today",
        detail: band.rule,
        href: "#log",
        cta: "Review today’s log ↓",
      };
    }
    if (todayExercises.length === 0) {
      return {
        badge: band.tone === "caution" ? "READINESS · REDUCE LOAD" : "NEXT · TRAINING",
        title: `Open ${activeWorkout.day}: ${activeWorkout.title}`,
        detail: band.tone === "caution" ? band.rule : `${activeWorkout.time} · Tap “+ Log this exercise” on any move.`,
        href: "#workouts",
        cta: "Go to today’s workout ↓",
      };
    }
    if (nextMeal) {
      return {
        badge: "NEXT · NUTRITION",
        title: `Log ${nextMeal.meal}: ${nextMeal.food}`,
        detail: `${nextMeal.calories} cal · ${nextMeal.protein} g protein — 1 tap from your plan on the right.`,
        href: "#log",
        cta: "Open food log ↓",
      };
    }
    return {
      badge: "ON TRACK TODAY",
      title: "Readiness, training, and planned meals logged",
      detail: "Review entries or adjust tomorrow’s prep and grocery checklist.",
      href: "#grocery",
      cta: "Check grocery list ↓",
    };
  }, [todayReadiness, todayExercises.length, activeWorkout, nextMeal]);

  function handleQuickLog(item: PlannedFoodItem) {
    dispatchFoodQuickLog({
      meal: item.meal,
      food: item.food,
      calories: item.calories,
      protein: item.protein,
      source: "Today plan",
    });
    setJustLogged(item.food);
    window.setTimeout(() => setJustLogged(""), 3500);
  }

  const calPct = Math.min(100, Math.round((totals.calories / macroTargets.caloriesMax) * 100));
  const proteinPct = Math.min(100, Math.round((totals.protein / macroTargets.proteinMax) * 100));
  const calRemaining = Math.max(0, macroTargets.caloriesMin - totals.calories);
  const proteinRemaining = Math.max(0, macroTargets.proteinMin - totals.protein);
  const readinessBand = todayReadiness ? getReadinessBand(todayReadiness.pain) : null;

  return (
    <section className="today-hub section" id="today" aria-labelledby="today-heading">
      <div className="section-heading today-heading">
        <div>
          <p className="eyebrow">TODAY COMMAND CENTER</p>
          <h2 id="today-heading">Plan, log, and next action</h2>
        </div>
        <div className="day-switcher" role="group" aria-label="Choose plan day">
          {days.map((plan) => (
            <button
              key={plan.day}
              type="button"
              aria-pressed={plan.weekdayIndex === selectedWeekday}
              onClick={() => setSelectedWeekdayOverride(plan.weekdayIndex)}
            >
              {plan.day.slice(0, 3)}
            </button>
          ))}
        </div>
      </div>

      <div className="today-grid">
        <div className="today-column">
          <article className="next-action-card">
            <span>{nextAction.badge}</span>
            <h3>{nextAction.title}</h3>
            <p>{nextAction.detail}</p>
            <div className="next-action-links">
              <a className="today-primary-btn" href={nextAction.href}>
                {nextAction.cta}
              </a>
              <a className="today-secondary-btn" href="#log">
                Quick add food / set
              </a>
            </div>
          </article>

          <div className="today-status-row">
            <article className="today-mini-card">
              <span className="mini-kicker">READINESS</span>
              {todayReadiness && readinessBand ? (
                <>
                  <strong className={`band-pill band-${readinessBand.tone}`}>{readinessBand.label}</strong>
                  <small>
                    Sleep {todayReadiness.sleep}h · Energy {todayReadiness.energy}/10 · Pain {todayReadiness.pain}/10
                  </small>
                </>
              ) : (
                <>
                  <strong>Not logged yet</strong>
                  <small>Rate sleep, energy &amp; pain before first set</small>
                </>
              )}
              <a href="#readiness">{todayReadiness ? "Update readiness →" : "Log readiness →"}</a>
            </article>

            <article className="today-mini-card">
              <span className="mini-kicker">SCHEDULED TRAINING</span>
              <strong>{activeWorkout.title}</strong>
              <small>
                {activeWorkout.day} · {activeWorkout.time} · {todayExercises.length} logged today
              </small>
              <a href="#workouts">Open workout plan →</a>
            </article>
          </div>

          <article className="today-progress-card">
            <div className="progress-stat">
              <div>
                <span>Today&apos;s calories</span>
                <strong>
                  {totals.calories.toLocaleString()} <small>/ {macroTargets.caloriesLabel}</small>
                </strong>
                <small className="remaining-note">
                  {calRemaining > 0 ? `${calRemaining.toLocaleString()} cal to lower target` : "Within starting range"}
                </small>
              </div>
              <div className="meter" aria-hidden="true">
                <i style={{ width: `${calPct}%` }} />
              </div>
            </div>
            <div className="progress-stat">
              <div>
                <span>Today&apos;s protein</span>
                <strong>
                  {totals.protein} g <small>/ {macroTargets.proteinLabel}</small>
                </strong>
                <small className="remaining-note">
                  {proteinRemaining > 0 ? `${proteinRemaining} g protein to lower target` : "Protein target met"}
                </small>
              </div>
              <div className="meter" aria-hidden="true">
                <i style={{ width: `${proteinPct}%` }} />
              </div>
            </div>
          </article>
        </div>

        <article className="today-meals-card">
          <div className="today-meals-head">
            <div>
              <p className="eyebrow">
                {activePlan.day.toUpperCase()} PLAN · {activePlan.date.toUpperCase()}
              </p>
              <h3>1-tap meal logging</h3>
            </div>
            <span>{activePlan.total}</span>
          </div>

          {justLogged && (
            <p className="inline-feedback success" role="status" aria-live="polite">
              ✓ Added <strong>{justLogged}</strong> to Today&apos;s food log.{" "}
              <a href="#log">View in Daily Tracker ↓</a>
            </p>
          )}

          <ul className="today-meal-list">
            {activePlan.foods.map((item) => {
              const isLogged = loggedFoodNames.has(item.food.trim().toLowerCase());
              return (
                <li key={`${item.meal}-${item.label}`} data-logged={isLogged}>
                  <div>
                    <span>{item.meal}</span>
                    <strong>{item.food}</strong>
                    <small>
                      {item.calories} cal · {item.protein}g protein
                    </small>
                  </div>
                  <button
                    type="button"
                    className={isLogged ? "logged-pill" : "quick-log-btn"}
                    onClick={() => handleQuickLog(item)}
                  >
                    {isLogged ? "✓ Log again" : "+ Log"}
                  </button>
                </li>
              );
            })}
          </ul>
        </article>
      </div>
    </section>
  );
}
