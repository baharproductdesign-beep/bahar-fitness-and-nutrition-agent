"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { days, groceries, reviewPrompts, type MealRecipe, type PlannedFoodItem } from "./data";
import {
  dispatchFoodQuickLog,
  dispatchGroceryAdd,
  STORAGE_KEYS,
  useStoredState,
  type CustomGroceryItem,
  type GroceryAddDetail,
} from "./events";
import { FRIDGE_INGREDIENTS, rankRecipesByIngredients } from "./tfidf";

const EMPTY_BOOL_MAP: Record<string, boolean> = {};
const EMPTY_STRING_MAP: Record<string, string> = {};
const EMPTY_CUSTOM_GROCERY: CustomGroceryItem[] = [];

export function WeekPlanSection() {
  const [checks, setChecks] = useStoredState<Record<string, boolean>>(STORAGE_KEYS.weekChecks, EMPTY_BOOL_MAP);
  const [loggedNote, setLoggedNote] = useState("");

  function toggleItem(key: string) {
    setChecks((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function handleLogPlannedFood(dayName: string, food: PlannedFoodItem) {
    const key = `${dayName}:${food.label}`;
    setChecks((prev) => ({ ...prev, [key]: true }));
    dispatchFoodQuickLog({
      meal: food.meal,
      food: food.food,
      calories: food.calories,
      protein: food.protein,
      source: `${dayName} plan`,
    });
    setLoggedNote(`Logged ${food.food} (${food.calories} cal, ${food.protein}g protein) to Today’s food log.`);
  }

  return (
    <section className="week section" id="week">
      <div className="section-heading">
        <div>
          <p className="eyebrow">SEVEN-DAY PLAN</p>
          <h2>Your week at a glance</h2>
        </div>
        <div className="week-head-meta">
          <p>Three meals and two snacks daily. Check items off or tap + Log to record them today—progress saves locally.</p>
          {Object.values(checks).some(Boolean) && (
            <button type="button" className="week-reset-btn" onClick={() => setChecks({})}>
              Reset week checks
            </button>
          )}
        </div>
      </div>

      {loggedNote && (
        <p className="inline-feedback success week-feedback" role="status" aria-live="polite">
          ✓ {loggedNote} <a href="#log">View in Daily Tracker ↑</a>
        </p>
      )}

      <div className="days-grid">
        {days.map((d, i) => {
          const doneCount = d.foods.filter((f) => checks[`${d.day}:${f.label}`]).length;
          return (
            <article className="day-card" key={d.day}>
              <div className="day-top">
                <div>
                  <span>
                    DAY {i + 1} · {doneCount}/{d.foods.length}
                  </span>
                  <h3>{d.day}</h3>
                </div>
                <strong>{d.date}</strong>
              </div>
              <p className="training">{d.training}</p>
              <p className="day-total">{d.total}</p>
              <ul>
                {d.foods.map((food) => {
                  const key = `${d.day}:${food.label}`;
                  const checked = Boolean(checks[key]);
                  return (
                    <li key={food.label}>
                      <label>
                        <input type="checkbox" checked={checked} onChange={() => toggleItem(key)} />
                        <span>{food.label}</span>
                      </label>
                      <button
                        type="button"
                        className="week-log-btn"
                        aria-label={`Log ${food.food} (${food.calories} calories)`}
                        onClick={() => handleLogPlannedFood(d.day, food)}
                      >
                        + Log
                      </button>
                    </li>
                  );
                })}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function RecipesSection() {
  const [statusMap, setStatusMap] = useState<Record<string, string>>({});
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [queryText, setQueryText] = useState("");
  const [apiPreview, setApiPreview] = useState<string | null>(null);
  const [apiLoading, setApiLoading] = useState(false);

  const report = useMemo(
    () => rankRecipesByIngredients(selectedIngredients, queryText),
    [selectedIngredients, queryText],
  );

  const isFiltering = selectedIngredients.length > 0 || queryText.trim().length > 0;

  function toggleIngredient(ingredient: string) {
    setApiPreview(null);
    setSelectedIngredients((prev) =>
      prev.includes(ingredient) ? prev.filter((item) => item !== ingredient) : [...prev, ingredient],
    );
  }

  function applyPreset(items: string[]) {
    setApiPreview(null);
    setQueryText("");
    setSelectedIngredients(items);
  }

  async function inspectLiveApi() {
    setApiLoading(true);
    try {
      const response = await fetch("/api/recipes/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ingredients: selectedIngredients, query: queryText }),
      });
      const json = (await response.json()) as {
        model?: string;
        confidence?: string;
        reason?: string;
        results?: Array<{ recipe?: { name?: string }; score?: number; confidence?: string }>;
      };
      const summary = {
        status: response.status,
        endpoint: "POST /api/recipes/match",
        model: json.model,
        confidence: json.confidence,
        reason: json.reason,
        topMatches: (json.results ?? []).slice(0, 3).map((r) => ({
          name: r.recipe?.name,
          score: Number((r.score ?? 0).toFixed(3)),
          confidence: r.confidence,
        })),
      };
      setApiPreview(JSON.stringify(summary, null, 2));
    } catch {
      setApiPreview(JSON.stringify({ error: "API unavailable while offline; client TF-IDF fallback remains active." }, null, 2));
    } finally {
      setApiLoading(false);
    }
  }

  function logRecipe(recipe: MealRecipe) {
    dispatchFoodQuickLog({
      meal: recipe.defaultMeal,
      food: recipe.name,
      calories: recipe.cal,
      protein: recipe.p,
      source: "Recipes",
    });
    setStatusMap((prev) => ({
      ...prev,
      [recipe.id]: `✓ Logged ${recipe.cal} cal (${recipe.p}g P) to Today`,
    }));
  }

  function addIngredients(recipe: MealRecipe) {
    dispatchGroceryAdd({
      items: recipe.ingredients,
      source: recipe.name,
    });
    setStatusMap((prev) => ({
      ...prev,
      [recipe.id]: `✓ Sent ${recipe.ingredients.length} ingredients to Grocery`,
    }));
  }

  return (
    <section className="recipes section" id="recipes">
      <div className="section-heading">
        <div>
          <p className="eyebrow">RECIPE LIBRARY · EXPLAINABLE TF-IDF MATCHER</p>
          <h2>Practical, repeatable meals</h2>
        </div>
        <p>
          Pick what is in your fridge to rank meals by TF-IDF similarity, inspect why each matched, or abstain when nothing fits. Every recipe connects in one tap to Today&apos;s log and your grocery list.
        </p>
      </div>

      <div className="recipe-matcher-panel" aria-label="Filter and rank recipes by ingredients">
        <div className="matcher-top-row">
          <label className="matcher-search">
            <span>SEARCH INGREDIENTS OR MEALS</span>
            <input
              type="search"
              value={queryText}
              onChange={(e) => {
                setApiPreview(null);
                setQueryText(e.target.value);
              }}
              placeholder="Search salmon, yogurt, lime, oats…"
            />
          </label>
          <div className="matcher-presets" role="group" aria-label="Example match scenarios">
            <button type="button" onClick={() => applyPreset(["Greek yogurt", "Oats", "Berries"])}>
              Strong match
            </button>
            <button type="button" onClick={() => applyPreset(["Chicken", "Broccoli"])}>
              Partial match
            </button>
            <button type="button" onClick={() => applyPreset(["Tofu", "Pasta"])}>
              No reliable match
            </button>
            {isFiltering && (
              <button type="button" className="preset-reset" onClick={() => applyPreset([])}>
                Show all 9
              </button>
            )}
          </div>
        </div>

        <div className="ingredient-chip-grid" role="group" aria-label="Fridge ingredients">
          {FRIDGE_INGREDIENTS.map((ingredient) => {
            const active = selectedIngredients.includes(ingredient);
            return (
              <button
                key={ingredient}
                type="button"
                aria-pressed={active}
                onClick={() => toggleIngredient(ingredient)}
              >
                {active ? `✓ ${ingredient}` : `+ ${ingredient}`}
              </button>
            );
          })}
        </div>

        <div className="matcher-status-bar">
          <p role="status" aria-live="polite">
            {report.reason}
          </p>
          <button type="button" className="api-inspect-btn" onClick={inspectLiveApi} disabled={apiLoading}>
            {apiLoading ? "Calling API…" : "Test POST /api/recipes/match"}
          </button>
        </div>

        {apiPreview && (
          <pre className="api-preview-code" aria-label="Live API JSON response">
            <code>{apiPreview}</code>
          </pre>
        )}
      </div>

      {report.confidence === "none" ? (
        <article className="no-match-card" role="status" aria-live="polite">
          <div>
            <span className="band-pill band-caution">ABSTAINED · SCORE BELOW 0.14 THRESHOLD</span>
            <h3>No reliable match for your current selection</h3>
            <p>{report.reason}</p>
          </div>
          <div className="no-match-actions">
            <button type="button" className="recipe-primary-btn" onClick={() => applyPreset([])}>
              Show all 9 core recipes
            </button>
            <button type="button" className="recipe-secondary-btn" onClick={() => applyPreset(["Greek yogurt", "Oats", "Berries"])}>
              Try Yogurt + Oats + Berries
            </button>
          </div>
        </article>
      ) : (
        <div className="recipe-grid">
          {report.results.map(({ recipe: m, score, confidence, explanation }) => (
            <article className="recipe-card" key={m.name}>
              <img src={m.image} alt={m.name} loading="lazy" decoding="async" />
              <div className="recipe-body">
                {isFiltering && (
                  <div className="match-meta-row">
                    <span className={`match-badge ${confidence}`}>
                      {confidence === "strong" ? "Strong match" : "Partial match"}
                    </span>
                    <small>Score {score.toFixed(2)}</small>
                  </div>
                )}
                <div className="recipe-title">
                  <h3>{m.name}</h3>
                  <span>{m.cal} cal</span>
                </div>
                <div className="chips">
                  <b>{m.p}P</b>
                  <b>{m.c}C</b>
                  <b>{m.f}F</b>
                  <b>{m.fiber} fiber</b>
                </div>
                {isFiltering && <p className="match-explanation">{explanation}</p>}
                <p>
                  <strong>Serving</strong> {m.serving}
                </p>
                <div className="recipe-actions">
                  <button type="button" className="recipe-primary-btn" onClick={() => logRecipe(m)}>
                    + Log meal
                  </button>
                  <button type="button" className="recipe-secondary-btn" onClick={() => addIngredients(m)}>
                    + To grocery
                  </button>
                </div>
                {statusMap[m.id] && (
                  <p className="recipe-feedback" role="status" aria-live="polite">
                    {statusMap[m.id]}{" "}
                    <a href={statusMap[m.id].includes("Grocery") ? "#grocery" : "#log"}>
                      {statusMap[m.id].includes("Grocery") ? "View list ↓" : "View log ↑"}
                    </a>
                  </p>
                )}
                <details>
                  <summary>Prep and storage</summary>
                  <p>
                    <strong>Method</strong> {m.method}
                  </p>
                  <p>
                    <strong>Store</strong> {m.store}
                  </p>
                </details>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

type GroceryFilter = "all" | "buy" | "stock" | "added";

export function GrocerySection() {
  const [checks, setChecks] = useStoredState<Record<string, boolean>>(STORAGE_KEYS.groceryChecks, EMPTY_BOOL_MAP);
  const [customItems, setCustomItems] = useStoredState<CustomGroceryItem[]>(
    STORAGE_KEYS.groceryCustom,
    EMPTY_CUSTOM_GROCERY,
  );
  const [filter, setFilter] = useState<GroceryFilter>("all");
  const [newItemName, setNewItemName] = useState("");
  const [newItemQty, setNewItemQty] = useState("");
  const [statusMessage, setStatusMessage] = useState<{ tone: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    const onAddFromRecipe = (event: Event) => {
      const detail = (event as CustomEvent<GroceryAddDetail>).detail;
      setCustomItems((current) => {
        const existingKeys = new Set(current.map((x) => `${x.item.toLowerCase()}|${x.status.toLowerCase()}`));
        const additions: CustomGroceryItem[] = [];
        for (const item of detail.items) {
          const dedupeKey = `${item.item.toLowerCase()}|${item.status.toLowerCase()}`;
          if (!existingKeys.has(dedupeKey)) {
            existingKeys.add(dedupeKey);
            additions.push({ ...item, id: crypto.randomUUID() });
          }
        }
        return additions.length > 0 ? [...additions, ...current] : current;
      });
      setFilter("all");
      setStatusMessage({
        tone: "ok",
        text: `Added ingredients from ${detail.source} to your shopping list.`,
      });
    };
    window.addEventListener("bahar-grocery-add", onAddFromRecipe);
    return () => window.removeEventListener("bahar-grocery-add", onAddFromRecipe);
  }, [setCustomItems]);

  const combinedRows = useMemo(() => {
    const base = groceries.map(([category, item, qty, store, status]) => ({
      key: `base:${item}`,
      category,
      item,
      qty,
      store,
      status,
      isCustom: false,
      customId: "",
    }));
    const custom = customItems.map((entry) => ({
      key: `custom:${entry.id}`,
      category: entry.category,
      item: entry.item,
      qty: entry.qty,
      store: entry.store,
      status: entry.status,
      isCustom: true,
      customId: entry.id,
    }));
    return [...custom, ...base];
  }, [customItems]);

  const filteredRows = useMemo(() => {
    if (filter === "buy") return combinedRows.filter((row) => row.status.toLowerCase().includes("buy"));
    if (filter === "stock") return combinedRows.filter((row) => row.status.toLowerCase().includes("check stock"));
    if (filter === "added") return combinedRows.filter((row) => row.isCustom);
    return combinedRows;
  }, [combinedRows, filter]);

  const remainingCount = combinedRows.filter((row) => !checks[row.key]).length;
  const checkedCount = combinedRows.length - remainingCount;

  function addCustomGrocery(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const item = newItemName.trim();
    const qty = newItemQty.trim() || "1";
    if (!item) {
      setStatusMessage({ tone: "err", text: "Enter an item name before adding to the grocery list." });
      return;
    }
    setCustomItems((current) => [
      { id: crypto.randomUUID(), category: "Added", item, qty, store: "Any store", status: "Custom item" },
      ...current,
    ]);
    setNewItemName("");
    setNewItemQty("");
    setStatusMessage({ tone: "ok", text: `Added ${item} (${qty}) to your grocery list.` });
  }

  function clearChecked() {
    setChecks({});
    setStatusMessage({ tone: "ok", text: "Cleared checked grocery boxes." });
  }

  return (
    <section className="grocery section" id="grocery">
      <div className="section-heading">
        <div>
          <p className="eyebrow">SHOPPING LIST</p>
          <h2>One efficient grocery haul</h2>
        </div>
        <p>
          Primary quantities serve Bahar only. Check commonly stocked foods before buying —{" "}
          <strong>{remainingCount}</strong> of {combinedRows.length} items remaining.
        </p>
      </div>

      <div className="grocery-toolbar">
        <div className="filter-pills" role="group" aria-label="Filter grocery items">
          <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
            All ({combinedRows.length})
          </button>
          <button type="button" aria-pressed={filter === "buy"} onClick={() => setFilter("buy")}>
            Buy
          </button>
          <button type="button" aria-pressed={filter === "stock"} onClick={() => setFilter("stock")}>
            Check stock
          </button>
          {customItems.length > 0 && (
            <button type="button" aria-pressed={filter === "added"} onClick={() => setFilter("added")}>
              Added ({customItems.length})
            </button>
          )}
        </div>
        {checkedCount > 0 && (
          <button type="button" className="grocery-clear-btn" onClick={clearChecked}>
            Clear {checkedCount} checked
          </button>
        )}
      </div>

      <form className="grocery-add-form" onSubmit={addCustomGrocery} noValidate>
        <label>
          Item
          <input
            type="text"
            value={newItemName}
            onChange={(e) => setNewItemName(e.target.value)}
            placeholder="Add extra item (e.g., Chia seeds)"
          />
        </label>
        <label>
          Quantity
          <input
            type="text"
            value={newItemQty}
            onChange={(e) => setNewItemQty(e.target.value)}
            placeholder="1 bag"
          />
        </label>
        <button type="submit">+ Add item</button>
      </form>

      {statusMessage && (
        <p
          className={`inline-feedback ${statusMessage.tone === "err" ? "error" : "success"}`}
          role={statusMessage.tone === "err" ? "alert" : "status"}
          aria-live="polite"
        >
          {statusMessage.text}
        </p>
      )}

      <div className="grocery-list">
        {filteredRows.length === 0 ? (
          <p className="grocery-empty">No items match this filter.</p>
        ) : (
          filteredRows.map((row) => (
            <div className="grocery-row-wrap" key={row.key} data-checked={Boolean(checks[row.key])}>
              <label className="grocery-row">
                <input
                  type="checkbox"
                  checked={Boolean(checks[row.key])}
                  onChange={() => setChecks((prev) => ({ ...prev, [row.key]: !prev[row.key] }))}
                />
                <span className="cat">{row.category}</span>
                <strong>{row.item}</strong>
                <span>{row.qty}</span>
                <small>
                  {row.store} · {row.status}
                </small>
              </label>
              {row.isCustom && (
                <button
                  type="button"
                  className="grocery-remove-btn"
                  aria-label={`Remove ${row.item}`}
                  onClick={() => {
                    setCustomItems((current) => current.filter((x) => x.id !== row.customId));
                    setStatusMessage({ tone: "ok", text: `Removed ${row.item}.` });
                  }}
                >
                  ×
                </button>
              )}
            </div>
          ))
        )}
      </div>

      <div className="cost">
        <strong>Estimated mixed-store range</strong>
        <span>$120–$170</span>
        <p>Broad July 2026 planning range before pantry staples; package size, region and sales vary.</p>
      </div>
    </section>
  );
}

export function WeeklyReviewSection() {
  const [notes, setNotes] = useStoredState<Record<string, string>>(STORAGE_KEYS.weeklyReview, EMPTY_STRING_MAP);
  const [savedNotice, setSavedNotice] = useState("");

  function updateField(prompt: string, value: string) {
    setNotes((prev) => ({ ...prev, [prompt]: value }));
    setSavedNotice("Saved automatically in this browser");
  }

  return (
    <section className="review section" id="review">
      <div>
        <p className="eyebrow">WEEKLY REVIEW</p>
        <h2>
          Keep what worked.
          <br />
          Change one thing.
        </h2>
        <p>Celebrate preparation, recovery choices and honest logging. Notes save locally as you type.</p>
        <div className="review-meta">
          <span role="status" aria-live="polite">
            {savedNotice || "Saved locally on this device"}
          </span>
          {Object.values(notes).some((v) => v.trim().length > 0) && (
            <button
              type="button"
              onClick={() => {
                setNotes({});
                setSavedNotice("Cleared weekly notes");
              }}
            >
              Clear notes
            </button>
          )}
        </div>
      </div>
      <form className="review-form" onSubmit={(e) => e.preventDefault()}>
        {reviewPrompts.map((prompt) => (
          <label key={prompt}>
            {prompt}
            <textarea
              rows={2}
              value={notes[prompt] ?? ""}
              onChange={(e) => updateField(prompt, e.target.value)}
              placeholder="Write a quick note…"
            />
          </label>
        ))}
      </form>
    </section>
  );
}
