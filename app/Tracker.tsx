"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";

type FoodEntry = { id: string; date: string; meal: string; food: string; calories: number; protein: number };
type ExerciseEntry = { id: string; date: string; exercise: string; sets: number; reps: number; weight: number; rpe: number; notes: string };
type ReadinessEntry = { id: string; date: string; sleep: number; stress: number; energy: number; soreness: number; pain: number; hydration: string; notes: string };

const today = () => {
  const date = new Date();
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
};

export function ExerciseLogLink({ name, work }: { name: string; work: string }) {
  return <a className="exercise-log-button" href="#exercise-logger" onClick={(event) => {
    event.preventDefault();
    window.dispatchEvent(new CustomEvent("bahar-exercise-select", { detail: { name, work } }));
  }}>+ Log this exercise</a>;
}

export default function Tracker() {
  const [foods, setFoods] = useState<FoodEntry[]>([]);
  const [exercises, setExercises] = useState<ExerciseEntry[]>([]);
  const [readiness, setReadiness] = useState<ReadinessEntry[]>([]);
  const [ready, setReady] = useState(false);
  const [localDate, setLocalDate] = useState("");
  const [exerciseName, setExerciseName] = useState("");
  const [message, setMessage] = useState("");
  const [showHistory, setShowHistory] = useState(false);
  const exerciseForm = useRef<HTMLFormElement>(null);
  const previous = exercises.filter(x => x.exercise.trim().toLowerCase() === exerciseName.trim().toLowerCase()).sort((a,b) => b.date.localeCompare(a.date))[0];

  useEffect(() => {
    const select = (event: Event) => {
      const { name, work } = (event as CustomEvent<{ name: string; work: string }>).detail;
      const form = exerciseForm.current;
      if (!form) return;
      const field = (key: string) => form.elements.namedItem(key) as HTMLInputElement;
      form.reset();
      field("date").value = today();
      setExerciseName(name);
      setMessage("");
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
    setLocalDate(today());
    const timer = window.setInterval(() => setLocalDate(today()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    setFoods(JSON.parse(localStorage.getItem("bahar-food-log") || "[]"));
    setExercises(JSON.parse(localStorage.getItem("bahar-exercise-log") || "[]"));
    setReadiness(JSON.parse(localStorage.getItem("bahar-readiness-log") || "[]"));
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem("bahar-food-log", JSON.stringify(foods)); }, [foods, ready]);
  useEffect(() => { if (ready) localStorage.setItem("bahar-exercise-log", JSON.stringify(exercises)); }, [exercises, ready]);
  useEffect(() => { if (ready) localStorage.setItem("bahar-readiness-log", JSON.stringify(readiness)); }, [readiness, ready]);

  const totals = useMemo(() => foods.filter(x => x.date === localDate).reduce((a, x) => ({
    calories: a.calories + x.calories, protein: a.protein + x.protein,
  }), { calories: 0, protein: 0 }), [foods, localDate]);

  function addFood(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setFoods(current => [{ id: crypto.randomUUID(), date: String(data.get("date")), meal: String(data.get("meal")), food: String(data.get("food")), calories: Number(data.get("calories")), protein: Number(data.get("protein")) }, ...current]);
    event.currentTarget.reset();
  }

  function addExercise(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("exercise")).trim();
    if (!name) { setMessage("Enter an exercise name."); return; }
    setExercises(current => [{ id: crypto.randomUUID(), date: String(data.get("date")), exercise: name, sets: Number(data.get("sets")), reps: Number(data.get("reps")), weight: Number(data.get("weight")), rpe: Number(data.get("rpe")), notes: String(data.get("notes")) }, ...current]);
    event.currentTarget.reset();
    setExerciseName("");
    setMessage(`Added ${name} to your exercise history.`);
  }

  function addReadiness(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setReadiness(current => [{ id: crypto.randomUUID(), date: String(data.get("date")), sleep: Number(data.get("sleep")), stress: Number(data.get("stress")), energy: Number(data.get("energy")), soreness: Number(data.get("soreness")), pain: Number(data.get("pain")), hydration: String(data.get("hydration")), notes: String(data.get("notes")) }, ...current]);
    event.currentTarget.reset();
  }

  return (
    <section className="tracker section" id="log">
      <div className="section-heading">
        <div><p className="eyebrow">DAILY TRACKER</p><h2>Log food and training</h2></div>
        <p>Your entries save privately in this browser on this device.</p>
      </div>
      <div className="today-summary">
        <div><span>Today&apos;s calories</span><strong>{totals.calories.toLocaleString()}</strong><small>of 1,600–1,700</small></div>
        <div><span>Today&apos;s protein</span><strong>{totals.protein} g</strong><small>of 130–140 g</small></div>
        <div><span>Exercises logged</span><strong>{exercises.filter(x => x.date === localDate).length}</strong><small>today</small></div>
      </div>
      <div className="logger-grid">
        <article className="logger-card readiness-logger" id="readiness">
          <div className="logger-title"><span>✓</span><div><p className="eyebrow">BEFORE TRAINING</p><h3>Log readiness</h3></div></div>
          <form onSubmit={addReadiness} className="log-form readiness-form">
            <label>Date<input name="date" type="date" defaultValue={localDate} required /></label>
            <label>Sleep (hours)<input name="sleep" type="number" min="0" max="24" step="0.5" placeholder="7" required /></label>
            <label>Stress (0–10)<input name="stress" type="number" min="0" max="10" placeholder="4" required /></label>
            <label>Energy (0–10)<input name="energy" type="number" min="0" max="10" placeholder="7" required /></label>
            <label>Soreness (0–10)<input name="soreness" type="number" min="0" max="10" placeholder="2" required /></label>
            <label>Highest pain (0–10)<input name="pain" type="number" min="0" max="10" placeholder="0" required /></label>
            <label>Hydration<select name="hydration"><option>Good</option><option>Okay</option><option>Low</option></select></label>
            <label className="wide">Pain area, illness, or notes<input name="notes" placeholder="Neck 0/10, wrist 1/10, no red flags" /></label>
            <button>Save readiness</button>
          </form>
          <p className="readiness-rule"><b>0–2:</b> continue if stable · <b>3–4:</b> reduce load, range or exercise · <b>5+ or sharp/radiating/worsening:</b> stop</p>
          <div className="entries">
            {readiness.length === 0 ? <p className="empty">Your readiness checks will appear here.</p> : readiness.slice(0, 6).map(x =>
              <div className="entry" key={x.id}><div><strong>{x.date} readiness</strong><small>Sleep {x.sleep}h · Stress {x.stress}/10 · Energy {x.energy}/10 · Soreness {x.soreness}/10 · Pain {x.pain}/10 · Hydration {x.hydration}{x.notes ? ` · ${x.notes}` : ""}</small></div><button aria-label={`Delete readiness for ${x.date}`} onClick={() => setReadiness(v => v.filter(i => i.id !== x.id))}>×</button></div>
            )}
          </div>
        </article>
        <article className="logger-card">
          <div className="logger-title"><span>01</span><div><p className="eyebrow">NUTRITION</p><h3>Add food</h3></div></div>
          <form onSubmit={addFood} className="log-form">
            <label>Date<input name="date" type="date" defaultValue={localDate} required /></label>
            <label>Meal<select name="meal"><option>Breakfast</option><option>Lunch</option><option>Dinner</option><option>Snack</option><option>Dessert</option></select></label>
            <label className="wide">Food or meal<input name="food" placeholder="Chicken quinoa bowl" required /></label>
            <label>Calories<input name="calories" type="number" min="0" placeholder="430" required /></label>
            <label>Protein (g)<input name="protein" type="number" min="0" placeholder="36" required /></label>
            <button>Add food</button>
          </form>
          <div className="entries">
            {foods.length === 0 ? <p className="empty">Your food entries will appear here.</p> : foods.slice(0, 8).map(x =>
              <div className="entry" key={x.id}><div><strong>{x.food}</strong><small>{x.date} · {x.meal} · {x.calories} cal · {x.protein}g protein</small></div><button aria-label={`Delete ${x.food}`} onClick={() => setFoods(v => v.filter(i => i.id !== x.id))}>×</button></div>
            )}
          </div>
        </article>
        <article className="logger-card" id="exercise-logger">
          <div className="logger-title"><span>02</span><div><p className="eyebrow">TRAINING</p><h3>Add exercise</h3></div></div>
          <form ref={exerciseForm} onSubmit={addExercise} className="log-form">
            <label>Date<input name="date" type="date" defaultValue={localDate} required /></label>
            <label className="wide">Exercise<input name="exercise" value={exerciseName} onChange={e => { setExerciseName(e.target.value); setMessage(""); }} placeholder="Matrix chest press" required /></label>
            {previous && <p className="wide readiness-rule">Last recorded ({previous.date}): {previous.sets} × {previous.reps} · {previous.weight} lb · RPE {previous.rpe}. Use as a reference, not an automatic increase.</p>}
            <label>Sets<input name="sets" type="number" min="1" placeholder="3" required /></label>
            <label>Reps<input name="reps" type="number" min="1" placeholder="10" required /></label>
            <label>Weight (lb)<input name="weight" type="number" min="0" step="0.5" placeholder="20" required /></label>
            <label>RPE<input name="rpe" type="number" min="1" max="10" step="0.5" placeholder="7" required /></label>
            <label className="wide">Notes<input name="notes" placeholder="Smooth reps, no pain" /></label>
            <button disabled={!ready}>Add exercise</button>
            <p className="wide" role="status" aria-live="polite">{message}</p>
          </form>
          <div className="entries">
            {exercises.length === 0 ? <p className="empty">Your exercise entries will appear here.</p> : exercises.slice(0, showHistory ? undefined : 8).map(x =>
              <div className="entry exercise-entry" key={x.id}><div><strong>{x.exercise}</strong><small>{x.date} · {x.sets} × {x.reps} · {x.weight} lb · RPE {x.rpe}{x.notes ? ` · ${x.notes}` : ""}</small></div><button aria-label={`Delete ${x.exercise}`} onClick={() => setExercises(v => v.filter(i => i.id !== x.id))}>×</button></div>
            )}
          </div>
          {exercises.length > 8 && <button type="button" onClick={() => setShowHistory(v => !v)}>{showHistory ? "Show recent entries" : "Show all exercise history"}</button>}
        </article>
      </div>
    </section>
  );
}
