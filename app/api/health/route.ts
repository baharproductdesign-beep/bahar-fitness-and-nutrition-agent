import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    app: "Bahar Fitness & Nutrition Agent",
    version: "0.2.0",
    endpoints: [
      { method: "GET", path: "/api/health", description: "Service health and endpoint index" },
      { method: "GET", path: "/api/plan", description: "7-day workout & nutrition plan, targets, and readiness rules (optional ?day=monday)" },
      { method: "POST", path: "/api/recipes/match", description: "Deterministic TF-IDF recipe matching with confidence tiers and no-match abstention" },
    ],
    privacy: "Personal food, exercise, and readiness logs stay in browser localStorage with JSON export/import backup.",
  });
}
