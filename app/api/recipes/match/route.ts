import { NextRequest, NextResponse } from "next/server";
import { rankRecipesByIngredients } from "../../../tfidf";

type MatchRequestBody = {
  ingredients?: unknown;
  query?: unknown;
};

export async function GET(request: NextRequest) {
  const rawIngredients = request.nextUrl.searchParams.get("ingredients") ?? "";
  const query = request.nextUrl.searchParams.get("q") ?? "";
  const ingredients = rawIngredients
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const report = rankRecipesByIngredients(ingredients, query);
  return NextResponse.json({
    model: "deterministic-tfidf-cosine-v1",
    thresholds: { strong: 0.32, minimumReliable: 0.14 },
    ...report,
  });
}

export async function POST(request: NextRequest) {
  let body: MatchRequestBody;
  try {
    body = (await request.json()) as MatchRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body. Send { ingredients: string[], query?: string }." },
      { status: 400 },
    );
  }

  if (body.ingredients !== undefined && !Array.isArray(body.ingredients)) {
    return NextResponse.json(
      { error: "Field 'ingredients' must be an array of strings." },
      { status: 400 },
    );
  }

  const ingredients = Array.isArray(body.ingredients)
    ? body.ingredients.filter((item): item is string => typeof item === "string" && item.trim().length > 0)
    : [];
  const query = typeof body.query === "string" ? body.query : "";

  const report = rankRecipesByIngredients(ingredients, query);
  return NextResponse.json({
    model: "deterministic-tfidf-cosine-v1",
    thresholds: { strong: 0.32, minimumReliable: 0.14 },
    ...report,
  });
}
