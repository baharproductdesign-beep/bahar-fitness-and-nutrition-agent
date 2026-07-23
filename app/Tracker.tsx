"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type FoodEntry = { id: string; date: string; meal: string; food: string; calories: number; protein: number };
type ExerciseEntry = { id: string; date: string; exercise: string; sets: number; reps: number; weight: number; rpe: number; notes: string };

const today = () => new Date().toISOString().slice(0, 10);

export default function Tracker() {
  const [foods, setFoods] = useState<FoodEntry[]>([]);
  const [exercises, setExercises] = useState<ExerciseEntry[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setFoods(JSON.parse(localStorage.getItem("bahar-food-log") || "[]"));
    setExercises(JSON.parse(localStorage.getItem("bahar-exercise-log") || "[]"));
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem("bahar-food-log", JSON.stringify(foods)); }, [foods, ready]);
  useEffect(() => { if (ready) localStorage.setItem("bahar-exercise-log", JSON.stringify(exercises)); }, [exercises, ready]);

  const totals = useMemo(() => foods.filter(x => x.date === today()).reduce((a, x) => ({
    calories: a.calories + x.calories, protein: a.protein + x.protein,
  }), { calories: 0, protein: 0 }), [foods]);

  function addFood(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setFoods(current => [{ id: crypto.randomUUID(), date: String(data.get("date")), meal: String(data.get("meal")), food: String(data.get("food")), calories: Number(data.get("calories")), protein: Number(data.get("protein")) }, ...current]);
    event.currentTarget.reset();
  }

  function addExercise(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setExercises(current => [{ id: crypto.randomUUID(), date: String(data.get("date")), exercise: String(data.get("exercise")), sets: Number(data.get("sets")), reps: Number(data.get("reps")), weight: Number(data.get("weight")), rpe: Number(data.get("rpe")), notes: String(data.get("notes")) }, ...current]);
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
        <div><span>Exercises logged</span><strong>{exercises.filter(x => x.date === today()).length}</strong><small>today</small></div>
      </div>
      <div className="logger-grid">
        <article className="logger-card">
          <div className="logger-title"><span>01</span><div><p className="eyebrow">NUTRITION</p><h3>Add food</h3></div></div>
          <form onSubmit={addFood} className="log-form">
            <label>Date<input name="date" type="date" defaultValue={today()} required /></label>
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
        <article className="logger-card">
          <div className="logger-title"><span>02</span><div><p className="eyebrow">TRAINING</p><h3>Add exercise</h3></div></div>
          <form onSubmit={addExercise} className="log-form">
            <label>Date<input name="date" type="date" defaultValue={today()} required /></label>
            <label className="wide">Exercise<input name="exercise" placeholder="Matrix chest press" required /></label>
            <label>Sets<input name="sets" type="number" min="1" placeholder="3" required /></label>
            <label>Reps<input name="reps" type="number" min="1" placeholder="10" required /></label>
            <label>Weight (lb)<input name="weight" type="number" min="0" step="0.5" placeholder="20" required /></label>
            <label>RPE<input name="rpe" type="number" min="1" max="10" step="0.5" placeholder="7" required /></label>
            <label className="wide">Notes<input name="notes" placeholder="Smooth reps, no pain" /></label>
            <button>Add exercise</button>
          </form>
          <div className="entries">
            {exercises.length === 0 ? <p className="empty">Your exercise entries will appear here.</p> : exercises.slice(0, 8).map(x =>
              <div className="entry" key={x.id}><div><strong>{x.exercise}</strong><small>{x.date} · {x.sets} × {x.reps} · {x.weight} lb · RPE {x.rpe}{x.notes ? ` · ${x.notes}` : ""}</small></div><button aria-label={`Delete ${x.exercise}`} onClick={() => setExercises(v => v.filter(i => i.id !== x.id))}>×</button></div>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
