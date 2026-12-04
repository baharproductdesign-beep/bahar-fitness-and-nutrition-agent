import { prepSteps, workouts } from "./data";
import { GrocerySection, RecipesSection, WeekPlanSection, WeeklyReviewSection } from "./InteractiveSections";
import MobileNav from "./MobileNav";
import MotionDemo from "./MotionDemo";
import PwaSupport from "./PwaSupport";
import TodayHub from "./TodayHub";
import Tracker, { ExerciseLogLink } from "./Tracker";

function Macro({ value, label }: { value: string; label: string }) {
  return (
    <div className="macro">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

export default function Home() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <PwaSupport />
      <MobileNav />
      <main id="main-content" tabIndex={-1}>

      <section className="hero" id="top">
        <div className="hero-image">
          <img src="/meals/meal_prep_scene.png" alt="Prepared chicken, grains and vegetables in glass containers" />
        </div>
        <div className="hero-copy">
          <p className="eyebrow">JULY 23–29, 2026</p>
          <h1>
            Your fitness.
            <br />
            Your nutrition.
            <br />
            <em>One place.</em>
          </h1>
          <p>
            A responsive home for your meal plan, recipes, groceries, preparation, food log and exercise history.
          </p>
          <div className="hero-actions">
            <a className="button" href="#today">
              Open Today hub <span>↓</span>
            </a>
            <a className="hero-secondary-link" href="#log">
              Jump straight to log →
            </a>
            <a className="hero-secondary-link" href="#product-demo">
              Watch the product demo →
            </a>
          </div>
        </div>
      </section>

      <TodayHub />

      <MotionDemo />

      <section className="dashboard section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">YOUR STARTING RANGE</p>
            <h2>Fuel the work. Support the recovery.</h2>
          </div>
          <p>Maintenance-oriented estimates, not strict limits. Adjust from hunger, energy, training and multi-week trends.</p>
        </div>
        <div className="macro-grid">
          <Macro value="1,600–1,700" label="calories" />
          <Macro value="130–140 g" label="protein" />
          <Macro value="165–190 g" label="carbs" />
          <Macro value="45–55 g" label="healthy fats" />
          <Macro value="30–40 g" label="fiber" />
        </div>
        <div className="approach-grid">
          <article>
            <span>STRENGTH DAYS</span>
            <h3>Carbs near training</h3>
            <p>Use the higher end of the range and keep a complete protein at every meal.</p>
          </article>
          <article>
            <span>RECOVERY DAYS</span>
            <h3>Protein stays steady</h3>
            <p>Use slightly smaller starch portions while preserving produce, fats and hydration.</p>
          </article>
          <article>
            <span>DAILY BASICS</span>
            <h3>2.5–3 L water</h3>
            <p>Creatine 3–5 g daily if already tolerated. Whey is optional, not required.</p>
          </article>
        </div>
      </section>

      <section className="workouts section" id="workouts">
        <div className="section-heading">
          <div>
            <p className="eyebrow">COMPLETE WEEKLY PROGRAM</p>
            <h2>Train with a clear plan</h2>
          </div>
          <p>
            Start conservatively, keep 2–4 reps in reserve and log the machine, settings and load. Modify or stop any movement that causes sharp, radiating or worsening symptoms.
          </p>
        </div>
        <div className="workout-list">
          {workouts.map((workout, dayIndex) => (
            <details className="workout-day" key={workout.day} open={dayIndex === 0}>
              <summary>
                <span className="workout-number">{String(dayIndex + 1).padStart(2, "0")}</span>
                <span>
                  <small>{workout.day}</small>
                  <strong>{workout.title}</strong>
                </span>
                <b>{workout.time}</b>
              </summary>
              <div className="workout-content">
                <div className="readiness-card">
                  <div>
                    <span>BEFORE YOU START</span>
                    <strong>Quick readiness check</strong>
                  </div>
                  <p>Sleep · energy · soreness · joint or neck pain · hydration</p>
                  <small>
                    <b>0–2</b> continue if stable · <b>3–4</b> reduce load or range · <b>5+</b> or sharp/radiating pain: stop
                  </small>
                  <a href="#readiness">Log readiness ↓</a>
                </div>
                <div className="form-check-card">
                  <div>
                    <span>POSTURE CHECK</span>
                    <strong>Set your position before adding load</strong>
                  </div>
                  <ul>
                    <li>Head and neck neutral</li>
                    <li>Ribs stacked over pelvis</li>
                    <li>Feet, knees and wrists aligned</li>
                    <li>Smooth, pain-free range</li>
                  </ul>
                  <p>Use a mirror or a short side-view video when safe. If posture changes, reduce the load or range—do not force the rep.</p>
                </div>
                <div className="session-note">
                  <span>WARM-UP</span>
                  <p>{workout.warmup}</p>
                </div>
                <div className="flow-visual">
                  <div className="flow-label">
                    <span>STEP 1</span>
                    <strong>Visual warm-up instructions</strong>
                  </div>
                  <div className="flow-crop warmup">
                    <img src={workout.guideImage} alt={`${workout.day} warm-up exercise instructions`} />
                    <span className="sequence-arrow">
                      FOLLOW LEFT <b>→</b> RIGHT
                    </span>
                  </div>
                </div>
                {workout.warmupSteps && (
                  <div className="warmup-block">
                    <div className="warmup-title">
                      <span>STEP 1</span>
                      <strong>Warm-up · 12–15 min</strong>
                    </div>
                    <div className="warmup-grid">
                      {workout.warmupSteps.map(([name, dose, cue], warmupIndex) => (
                        <article key={name}>
                          <span>{warmupIndex + 1}</span>
                          <h3>{name}</h3>
                          <strong>{dose}</strong>
                          <p>{cue}</p>
                        </article>
                      ))}
                    </div>
                    <p className="warmup-check">
                      <b>✓ After warm-up:</b> {workout.warmupCheck}
                    </p>
                  </div>
                )}
                <div className={dayIndex === 0 ? "visual-exercise-grid" : "exercise-table"}>
                  {dayIndex !== 0 && (
                    <div className="exercise-head">
                      <span>Exercise</span>
                      <span>Work</span>
                      <span>Start / effort</span>
                      <span>Rest</span>
                      <span>Tempo</span>
                    </div>
                  )}
                  {workout.exercises.map(([name, work, start, rest, tempo, cue, image], exerciseIndex) =>
                    dayIndex === 0 ? (
                      <article className="visual-exercise-card" key={name}>
                        <div className="instruction-image">
                          <img src={image} alt={`${name} start and finish positions`} />
                          <span className="start-label">START</span>
                          <span className="finish-label">FINISH</span>
                          <i className="posture-pointer start-posture">
                            POSTURE ✓ <b>↘</b>
                          </i>
                          <i className="posture-pointer finish-posture">
                            <b>↙</b> POSTURE ✓
                          </i>
                          <b className="movement-arrow" aria-hidden="true">
                            →
                          </b>
                        </div>
                        <div className="visual-exercise-body">
                          <p className="exercise-kicker">EXERCISE {exerciseIndex + 1}</p>
                          <h3>{name}</h3>
                          <div className="exercise-metrics">
                            <div>
                              <strong>{work}</strong>
                              <span>SETS × REPS</span>
                            </div>
                            <div>
                              <strong>{start}</strong>
                              <span>LOAD / EFFORT</span>
                            </div>
                            <div>
                              <strong>{rest}</strong>
                              <span>REST</span>
                            </div>
                            <div>
                              <strong>{tempo}</strong>
                              <span>TEMPO</span>
                            </div>
                          </div>
                          <p className="coach-cue">
                            <b>Coach&apos;s cue:</b> {cue}
                          </p>
                          <p className="posture-cue">
                            <b>Form check:</b> neutral neck · ribs stacked · joints aligned · controlled return
                          </p>
                          <details className="setup-guide">
                            <summary>Setup &amp; safety instructions</summary>
                            <p>
                              Adjust the machine to fit your body, complete one easy rehearsal set, and use a pain-free range. Exhale through the effort and keep the final reps smooth. Reduce the load if your posture changes.
                            </p>
                          </details>
                          <ExerciseLogLink name={name} work={work} />
                        </div>
                      </article>
                    ) : (
                      <article className="exercise-row" key={name}>
                        <div className="exercise-name">
                          <span>{String(exerciseIndex + 1).padStart(2, "0")}</span>
                          <div>
                            <h3>{name}</h3>
                            <p>{cue}</p>
                          </div>
                        </div>
                        <strong data-label="Work">{work}</strong>
                        <strong data-label="Start / effort">{start}</strong>
                        <strong data-label="Rest">{rest}</strong>
                        <strong data-label="Tempo">{tempo}</strong>
                        <ExerciseLogLink name={name} work={work} />
                      </article>
                    ),
                  )}
                </div>
                {workout.movementGuideImage && (
                  <article className="movement-guide">
                    <div className="flow-label">
                      <span>STEP 2</span>
                      <strong>Main workout · visual demonstrations</strong>
                    </div>
                    <div className="movement-guide-image">
                      <img src={workout.movementGuideImage} alt={`${workout.day} main workout movement demonstrations`} />
                      <span>GREEN ARROWS SHOW THE MOVEMENT</span>
                    </div>
                    <p>Match the numbered exercise list above to the panels from left to right. Set your posture first, move slowly in the arrow direction, and return with control.</p>
                  </article>
                )}
                {workout.techniqueImage && (
                  <article className="technique-guide">
                    <div className="technique-guide-image">
                      <img src={workout.techniqueImage} alt={`${workout.techniqueTitle} visual instructions`} />
                      <span>FOLLOW THE ARROWS</span>
                    </div>
                    <div>
                      <p className="eyebrow">TECHNIQUE SPOTLIGHT</p>
                      <h3>{workout.techniqueTitle}</h3>
                      <p>{workout.techniqueText}</p>
                      <small>Stop or reduce the range if symptoms reach 3–4/10. Stop for 5+/10, sharp, radiating, worsening pain, numbness or tingling.</small>
                    </div>
                  </article>
                )}
                <div className="flow-visual cooldown-visual">
                  <div className="flow-label">
                    <span>STEP 3</span>
                    <strong>Visual cool-down instructions</strong>
                  </div>
                  <div className="flow-crop cooldown">
                    <img src={workout.guideImage} alt={`${workout.day} cool-down exercise instructions`} />
                    <span className="sequence-arrow">
                      FOLLOW LEFT <b>→</b> RIGHT
                    </span>
                  </div>
                </div>
                <div className="session-note cooldown">
                  <span>COOL-DOWN</span>
                  <p>{workout.cooldown}</p>
                </div>
                <a className="workout-log-link" href="#log">
                  Log this workout ↓
                </a>
              </div>
            </details>
          ))}
        </div>
      </section>

      <Tracker />

      <WeekPlanSection />

      <RecipesSection />

      <GrocerySection />

      <section className="prep section" id="prep">
        <div className="prep-hero">
          <img src="/meals/meal_prep_scene.png" alt="Weekly meal preparation containers" />
          <div>
            <p className="eyebrow">60–90 MINUTES</p>
            <h2>
              Prep once.
              <br />
              Make the week easier.
            </h2>
          </div>
        </div>
        <div className="timeline">
          {prepSteps.map(([time, title, text]) => (
            <article key={time}>
              <b>{time}</b>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="safety-grid">
          <article>
            <h3>Cool</h3>
            <p>Use shallow containers and refrigerate within 2 hours.</p>
          </article>
          <article>
            <h3>Store</h3>
            <p>Keep 3–4 day portions refrigerated; freeze later-week portions.</p>
          </article>
          <article>
            <h3>Reheat</h3>
            <p>Reheat leftovers to 165 F. Add sauces and avocado afterward.</p>
          </article>
        </div>
      </section>

      <section className="learn section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">QUICK COACHING</p>
            <h2>Flexible, not fragile</h2>
          </div>
        </div>
        <div className="learn-grid">
          <article>
            <span>01</span>
            <h3>Protein</h3>
            <p>Supports muscle repair and preservation. Spread it across the day.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Fiber</h3>
            <p>Supports fullness and digestion. Increase gradually and pair with fluids.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Creatine</h3>
            <p>3–5 g daily is a common dose for healthy adults. Timing is flexible.</p>
          </article>
          <article>
            <span>04</span>
            <h3>One larger meal?</h3>
            <p>Return to normal at the next meal. No punishment or compensation.</p>
          </article>
        </div>
      </section>

      <WeeklyReviewSection />
      </main>

      <footer>
        <div className="brand">
          <span>BF</span>Bahar Fitness &amp; Nutrition Agent
        </div>
        <div className="footer-meta">
          <p>Consistency builds the structure. Nourishment builds the strength.</p>
          <p className="footer-api-links">
            JSON API: <a href="/api/health">/api/health</a> · <a href="/api/plan">/api/plan</a> ·{" "}
            <a href="/api/recipes/match?ingredients=Greek%20yogurt,Oats,Berries">/api/recipes/match</a>
          </p>
        </div>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
