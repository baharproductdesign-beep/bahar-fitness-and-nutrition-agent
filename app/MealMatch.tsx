"use client";
import { useState } from "react";
import { matchMeals, type Recipe } from "./meal-model";
export default function MealMatch({recipes}:{recipes:Recipe[]}) {
  const [query,setQuery]=useState("");
  const [submitted,setSubmitted]=useState<string|null>(null);
  const results=submitted===null?[]:matchMeals(submitted,recipes);
  return <section className="section" id="meal-match" aria-labelledby="meal-match-title">
    <div className="section-heading"><div><p className="eyebrow">SMART RECIPE SEARCH · LOCAL ML PROTOTYPE</p><h2 id="meal-match-title">Find a meal with what you have.</h2></div><p>Search the recipe library by ingredient. The retrieval model learns word weights from the recipe catalog, not your personal records.</p></div>
    <div className="logger-card">
      <form className="log-form" onSubmit={e=>{e.preventDefault();setSubmitted(query.trim());}}>
        <label className="wide">Ingredients<input value={query} maxLength={100} onChange={e=>{setQuery(e.target.value);setSubmitted(null);}} placeholder="e.g. chicken and quinoa" required/></label>
        <button>Find matching meals</button>
      </form>
      <p>Try: {["chicken quinoa","yogurt berries","salmon broccoli","tofu"].map(q=><button type="button" key={q} onClick={()=>{setQuery(q);setSubmitted(q);}} style={{margin:"4px",padding:"8px",border:"1px solid #bacbc2",borderRadius:8,background:"white",color:"#174c36"}}>{q}</button>)}</p>
      <p className="readiness-rule">Ingredient matching only. Dietary restrictions, allergies, timing, and nutrition limits are not supported. Review the complete ingredient list before choosing a meal.</p>
      <div role="status" aria-live="polite">{submitted===null?"Enter ingredients to get started.":results.length?results.length+" matching recipes.":"No reliable match. Try simple ingredient names or browse the full library."}</div>
      <div className="recipe-grid" style={{marginTop:20}}>{results.map(({recipe,matched})=><article className="recipe-card" key={recipe.name}><img src={recipe.image} alt="" loading="lazy"/><div className="recipe-body"><h3>{recipe.name}</h3><p><strong>Why this matched:</strong> {matched.join(", ")}</p><p>{recipe.serving}</p><p>{recipe.cal} estimated calories · {recipe.p} g estimated protein</p><details><summary>Preparation</summary><p>{recipe.method}</p></details></div></article>)}</div>
      <a href="#recipes">Browse all recipes ↓</a>
      <details><summary>How the model works</summary><p>TF-IDF weights are fitted from recipe names and ingredient descriptions. Cosine similarity ranks matching recipes. All meaningful query terms must appear together; unsupported constraints and unfamiliar ingredients return no result. This is a small retrieval model, not an LLM or a medical recommendation system. No query is sent to a server.</p></details>
    </div>
  </section>;
}
