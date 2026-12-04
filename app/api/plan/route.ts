import { NextRequest, NextResponse } from "next/server";
import { days, groceries, macroTargets, mealList, prepSteps, workouts } from "../../data";

const READINESS_RULES = [
  { band: "0-2", action: "continue", guidance: "Continue as planned if stable, keeping 2–4 reps in reserve." },
  { band: "3-4", action: "reduce", guidance: "Reduce load, range, or swap to a gentler variation." },
  { band: "5+ or sharp/radiating", action: "stop", guidance: "Stop the movement and prioritize rest or clinical guidance." },
];

export async function GET(request: NextRequest) {
  const dayParam = request.nextUrl.searchParams.get("day")?.trim().toLowerCase();

  if (dayParam) {
    const matchedDay = days.find((d) => d.day.toLowerCase() === dayParam);
    const matchedWorkout = workouts.find((w) => w.day.toLowerCase() === dayParam);
    if (!matchedDay || !matchedWorkout) {
      return NextResponse.json(
        {
          error: `Unknown day '${dayParam}'. Use monday through sunday.`,
          validDays: days.map((d) => d.day.toLowerCase()),
        },
        { status: 400 },
      );
    }
    return NextResponse.json({
      day: matchedDay,
      workout: matchedWorkout,
      macroTargets,
      readinessRules: READINESS_RULES,
    });
  }

  return NextResponse.json({
    macroTargets,
    readinessRules: READINESS_RULES,
    days,
    workouts,
    recipes: mealList,
    groceriesCount: groceries.length,
    prepSteps,
  });
}
