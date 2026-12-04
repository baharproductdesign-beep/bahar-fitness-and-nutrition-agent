import { mealList, type MealRecipe } from "./data";

export const FRIDGE_INGREDIENTS = [
  "Greek yogurt",
  "Oats",
  "Berries",
  "Eggs",
  "Chicken",
  "Turkey",
  "Salmon",
  "Shrimp",
  "Beef",
  "Quinoa",
  "Rice",
  "Avocado",
  "Broccoli",
  "Sweet potato",
  "Tofu",
  "Pasta",
] as const;

export type MatchConfidence = "strong" | "partial" | "none";

export type RankedRecipeResult = {
  recipe: MealRecipe;
  score: number;
  confidence: Exclude<MatchConfidence, "none">;
  matchedTerms: string[];
  missingIngredients: string[];
  explanation: string;
};

export type RecipeMatchReport = {
  confidence: MatchConfidence;
  results: RankedRecipeResult[];
  queryTokens: string[];
  reason: string;
};

const STOP_WORDS = new Set([
  "and",
  "or",
  "with",
  "the",
  "for",
  "cup",
  "cups",
  "oz",
  "tsp",
  "tbsp",
  "raw",
  "cooked",
  "dry",
  "medium",
  "large",
  "slice",
  "slices",
]);

function normalizeToken(raw: string): string {
  const cleaned = raw.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!cleaned) return "";
  if (cleaned === "berries" || cleaned === "strawberries") return "berry";
  if (cleaned === "oats" || cleaned === "oat") return "oat";
  if (cleaned === "potatoes") return "potato";
  if (cleaned === "eggs") return "egg";
  if (cleaned === "vegetables" || cleaned === "veggie") return "vegetable";
  if (cleaned === "meatballs") return "meatball";
  if (cleaned.endsWith("s") && cleaned.length > 4 && !cleaned.endsWith("ss")) {
    return cleaned.slice(0, -1);
  }
  return cleaned;
}

function tokenize(text: string): string[] {
  return text
    .split(/[\s,/+·\-()]+/)
    .map(normalizeToken)
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token));
}

type IndexedRecipe = {
  recipe: MealRecipe;
  tfidf: Map<string, number>;
  norm: number;
  rawTextLower: string;
};

const CORPUS: IndexedRecipe[] = (() => {
  const docs = mealList.map((recipe) => {
    const ingredientText = recipe.ingredients.map((ing) => ing.item).join(" ");
    const fullText = `${recipe.name} ${recipe.serving} ${ingredientText}`;
    return {
      recipe,
      tokens: tokenize(fullText),
      rawTextLower: fullText.toLowerCase(),
    };
  });

  const df = new Map<string, number>();
  for (const doc of docs) {
    const unique = new Set(doc.tokens);
    for (const token of unique) {
      df.set(token, (df.get(token) ?? 0) + 1);
    }
  }

  const totalDocs = docs.length;
  return docs.map((doc) => {
    const tf = new Map<string, number>();
    for (const token of doc.tokens) {
      tf.set(token, (tf.get(token) ?? 0) + 1);
    }
    const tfidf = new Map<string, number>();
    let sqSum = 0;
    for (const [token, count] of tf.entries()) {
      const idf = Math.log((1 + totalDocs) / (1 + (df.get(token) ?? 0))) + 1;
      const weight = (count / doc.tokens.length) * idf;
      tfidf.set(token, weight);
      sqSum += weight * weight;
    }
    return {
      recipe: doc.recipe,
      tfidf,
      norm: Math.sqrt(sqSum) || 1,
      rawTextLower: doc.rawTextLower,
    };
  });
})();

const STRONG_THRESHOLD = 0.32;
const MIN_RELIABLE_THRESHOLD = 0.14;

export function rankRecipesByIngredients(
  selectedIngredients: string[],
  searchText: string,
): RecipeMatchReport {
  const combinedTerms = [...selectedIngredients, ...searchText.split(/\s+/)].filter(Boolean);
  const queryTokens = Array.from(new Set(tokenize(combinedTerms.join(" "))));

  if (queryTokens.length === 0) {
    return {
      confidence: "strong",
      results: mealList.map((recipe) => ({
        recipe,
        score: 1,
        confidence: "strong",
        matchedTerms: [],
        missingIngredients: [],
        explanation: "Showing all 9 core recipes. Pick ingredients or search above to rank by what you have.",
      })),
      queryTokens: [],
      reason: "Showing all 9 recipes.",
    };
  }

  const queryWeights = new Map<string, number>();
  let qSq = 0;
  for (const token of queryTokens) {
    queryWeights.set(token, 1);
    qSq += 1;
  }
  const qNorm = Math.sqrt(qSq) || 1;

  const scored: RankedRecipeResult[] = [];
  for (const doc of CORPUS) {
    let dot = 0;
    const matchedNormalized = new Set<string>();
    for (const [token, qWeight] of queryWeights.entries()) {
      const dWeight = doc.tfidf.get(token) ?? 0;
      if (dWeight > 0) {
        dot += qWeight * dWeight;
        matchedNormalized.add(token);
      }
    }
    const score = dot / (doc.norm * qNorm);
    if (score < MIN_RELIABLE_THRESHOLD || matchedNormalized.size === 0) continue;

    const matchedLabels = selectedIngredients.filter((ing) =>
      tokenize(ing).some((tok) => matchedNormalized.has(tok)),
    );
    const matchedTerms =
      matchedLabels.length > 0 ? matchedLabels : Array.from(matchedNormalized);

    const missingIngredients = doc.recipe.ingredients
      .map((ing) => ing.item)
      .filter((item) => !tokenize(item).some((tok) => matchedNormalized.has(tok)));

    const confidence: "strong" | "partial" = score >= STRONG_THRESHOLD ? "strong" : "partial";
    const explanation =
      confidence === "strong"
        ? `Matches ${matchedTerms.join(", ")}. ${
            missingIngredients.length > 0
              ? `Also needs: ${missingIngredients.slice(0, 3).join(", ")}.`
              : "All main components matched."
          }`
        : `Partial match on ${matchedTerms.join(", ")}. Missing ${missingIngredients.length} items (${missingIngredients.slice(0, 3).join(", ")}).`;

    scored.push({
      recipe: doc.recipe,
      score,
      confidence,
      matchedTerms,
      missingIngredients,
      explanation,
    });
  }

  scored.sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    const labelList = selectedIngredients.length > 0 ? selectedIngredients.join(", ") : searchText.trim();
    return {
      confidence: "none",
      results: [],
      queryTokens,
      reason: `No reliable match for ${labelList}. None of the 9 core recipes use those ingredients above the 0.14 similarity threshold—clear filters to browse all recipes instead of forcing a weak guess.`,
    };
  }

  const topConfidence = scored[0].confidence;
  return {
    confidence: topConfidence,
    results: scored,
    queryTokens,
    reason:
      topConfidence === "strong"
        ? `Ranked ${scored.length} matching recipe${scored.length === 1 ? "" : "s"} by TF-IDF cosine similarity.`
        : `Only partial matches found (top score ${scored[0].score.toFixed(2)}). Check missing ingredients before cooking.`,
  };
}
