const meals = {
  yogurt: { name: "Greek Yogurt Berry-Oat Bowl", image: "/meals/yogurt_berry_oat_bowl.png", cal: 350, p: 30, c: 48, f: 8, fiber: 9, serving: "1 cup Greek yogurt, 1/3 cup dry oats, 1 cup berries/kiwi, 1 tsp chia, 2 tsp walnuts", method: "Layer yogurt, oats and fruit. Finish with chia and walnuts.", store: "Prep fruit 2 days ahead; assemble before eating." },
  omelet: { name: "Vegetable Omelet, Toast & Berries", image: "/meals/omelet_toast_berries.png", cal: 360, p: 29, c: 36, f: 11, fiber: 7, serving: "1 egg + 3/4 cup egg whites, 1 cup vegetables, 1 slice whole-grain toast, 1 cup strawberries", method: "Saute vegetables, add egg mixture and fold. Serve with toast and berries.", store: "Best fresh; chop vegetables up to 3 days ahead." },
  oats: { name: "Overnight Oats with Greek Yogurt", image: "/meals/yogurt_berry_oat_bowl.png", cal: 370, p: 29, c: 52, f: 8, fiber: 10, serving: "1/2 cup dry oats, 3/4 cup Greek yogurt, 1/2 banana, 1/2 cup berries, 1 tsp chia", method: "Stir oats, yogurt and chia; chill overnight. Add fruit in the morning.", store: "Refrigerate sealed up to 3 days." },
  chicken: { name: "Mediterranean Chicken Quinoa Bowl", image: "/meals/chicken_quinoa_bowl.png", cal: 430, p: 36, c: 48, f: 11, fiber: 10, serving: "4 oz cooked chicken, 3/4 cup cooked quinoa, 1.5 cups vegetables, 1/4 avocado, 2 Tbsp yogurt sauce", method: "Layer quinoa, vegetables and chicken; add avocado and sauce.", store: "Refrigerate base 3-4 days; keep sauce separate." },
  wrap: { name: "Turkey Avocado Crunch Wrap", image: "/meals/chicken_quinoa_bowl.png", cal: 420, p: 34, c: 42, f: 14, fiber: 8, serving: "1 whole-wheat tortilla, 4 oz cooked turkey, 1/4 avocado, 1 cup vegetables, 2 Tbsp yogurt sauce", method: "Layer, roll tightly and toast seam-side down.", store: "Store filling 3 days; assemble within 12 hours." },
  shrimp: { name: "Shrimp Quinoa Lime Bowl", image: "/meals/shrimp_quinoa_bowl.png", cal: 445, p: 36, c: 48, f: 13, fiber: 9, serving: "5 oz cooked shrimp, 3/4 cup cooked quinoa, 1.5 cups vegetables, 1/4 avocado, 2 Tbsp lime-yogurt sauce", method: "Warm shrimp and quinoa; add vegetables, avocado and sauce.", store: "Refrigerate cooked shrimp up to 3 days." },
  salmon: { name: "Baked Salmon, Broccoli & Sweet Potato", image: "/meals/salmon_broccoli_sweet_potato.png", cal: 520, p: 35, c: 44, f: 22, fiber: 10, serving: "5 oz cooked salmon, 2 cups broccoli, 8 oz cooked sweet potato, 1 tsp olive oil", method: "Roast vegetables at 425 F; add salmon for the final 12-15 minutes.", store: "Refrigerate up to 3 days; reheat gently." },
  beef: { name: "Lean Beef Vegetable Rice Stir-Fry", image: "/meals/beef_vegetable_rice.png", cal: 490, p: 37, c: 52, f: 15, fiber: 9, serving: "4 oz cooked lean beef, 3/4 cup cooked brown rice, 2 cups vegetables, 1 tsp oil", method: "Sear beef, stir-fry vegetables and serve over rice.", store: "Refrigerate 3-4 days or freeze up to 2 months." },
  turkey: { name: "Turkey Meatballs, Rice & Roasted Vegetables", image: "/meals/turkey_meatballs_vegetables.png", cal: 455, p: 38, c: 50, f: 13, fiber: 9, serving: "5 meatballs from 5 oz raw turkey, 2/3 cup cooked rice, 2 cups vegetables, 1/3 cup tomato sauce", method: "Bake meatballs at 400 F to 165 F; serve with vegetables, rice and sauce.", store: "Refrigerate 3-4 days; freeze meatballs up to 2 months." },
};

const days = [
  { day:"Thursday", date:"Jul 23", training:"Deep Core & Mobility", total:"1,650 cal · 131P · 195C · 46F · 39 fiber", foods:["Greek Yogurt Berry-Oat Bowl","Shrimp Quinoa Lime Bowl","Turkey Meatballs","Apple & Almonds","Vegetables + Yogurt Dip"] },
  { day:"Friday", date:"Jul 24", training:"Upper Body Strength", total:"1,700 cal · 133P · 166C · 56F · 35 fiber", foods:["Vegetable Omelet","Mediterranean Chicken Bowl","Baked Salmon Dinner","Cottage Cheese + Kiwi","Berry Yogurt Cup"] },
  { day:"Saturday", date:"Jul 25", training:"Optional Recovery", total:"1,620 cal · 130P · 184C · 45F · 36 fiber", foods:["Overnight Oats","Turkey Avocado Wrap","Beef Stir-Fry","Berry Yogurt Cup","Vegetables + Light Dip"] },
  { day:"Sunday", date:"Jul 26", training:"Recovery & Review", total:"1,650 cal · 131P · 195C · 46F · 39 fiber", foods:["Greek Yogurt Berry-Oat Bowl","Shrimp Quinoa Lime Bowl","Turkey Meatballs","Apple & Almonds","Vegetables + Yogurt Dip"] },
  { day:"Monday", date:"Jul 27", training:"Lower Body Strength", total:"1,700 cal · 133P · 166C · 56F · 35 fiber", foods:["Vegetable Omelet","Mediterranean Chicken Bowl","Baked Salmon Dinner","Cottage Cheese + Kiwi","Berry Yogurt Cup"] },
  { day:"Tuesday", date:"Jul 28", training:"Wrist Rehab & Mobility", total:"1,625 cal · 129P · 189C · 47F · 38 fiber", foods:["Greek Yogurt Berry-Oat Bowl","Turkey Avocado Wrap","Turkey Meatballs","Apple & Almonds","Vegetables + Yogurt Dip"] },
  { day:"Wednesday", date:"Jul 29", training:"Full Body Strength", total:"1,680 cal · 135P · 190C · 46F · 37 fiber", foods:["Overnight Oats","Mediterranean Chicken Bowl","Beef Stir-Fry","Cottage Cheese + Kiwi","Berry Yogurt Cup"] },
];

const workouts = [
  {
    day: "Monday", title: "Lower Body Strength", time: "55–70 min",
    guideImage: "/instructions/monday-flow.png",
    warmup: "3–5 min easy bike or walk, then bodyweight squats, glute bridges and 1–3 light leg-press warm-up sets.",
    exercises: [
      ["Leg Press","3 × 10–12","Lightest setting · RPE 6–7","90 sec","3–1–2","Back and pelvis supported; heels down; knees track over toes.","/workouts/leg-press-start-finish.png"],
      ["Matrix Seated Leg Curl","3 × 10–12","20 lb trial · RPE 6–7","90 sec","2–1–3","Align knees with the machine pivot; pull with heels and keep hips down.","/workouts/seated-leg-curl-start-finish.png"],
      ["Hip Thrust Machine","3 × 10–12","Lightest setting · RPE 6–7","90 sec","2–1–2","Keep your ribs stacked, chin gently tucked, and finish with your glutes—not your lower back.","/workouts/hip-thrust-start-finish.png"],
      ["Supported Split Squat","2 × 8/side","Bodyweight · RPE 6","75 sec","3–1–2","Use support for balance; stay tall and track the front knee over the toes.","/workouts/supported-split-squat-start-finish.png"],
    ],
    cooldown: "3–6 min easy walking, gentle quad/hamstring mobility and relaxed breathing."
  },
  {
    day: "Tuesday", title: "Wrist Rehab, Grip & Mobility", time: "11–20 min",
    guideImage: "/instructions/tuesday-flow.png",
    techniqueImage: "/instructions/tuesday-wrist-technique.png",
    techniqueTitle: "Exact wrist sequence",
    techniqueText: "Support your forearm, relax your shoulder and move only through a comfortable wrist range. Use 2–3 lb only if symptoms stay stable and form remains controlled.",
    warmup: "1–2 easy minutes of wrist circles and tendon glides. Keep symptoms stable at 0–2/10.",
    exercises: [
      ["Static forearm stretch","1 × 30 sec/side","Gentle tension only","20 sec","Steady hold","Keep the elbow comfortable and avoid forcing the wrist."],
      ["Palm-down wrist curl","3 sets","2–3 lb trial","40 sec","Slow and controlled","Support the forearm; lift and lower through a small pain-free range."],
      ["Palm-up wrist curl","3 sets","2–3 lb trial","40 sec","Slow and controlled","Keep the forearm supported and the shoulder relaxed."],
      ["Static wrist-flexion stretch","1 × 30 sec/side","Gentle tension only","—","Steady hold","Use light pressure; stop for tingling, sharp pain or increasing symptoms."],
    ],
    cooldown: "Relax the hands and shoulders. Optional: 10 minutes of gentle full-body stretching. A clinician-provided rehab plan overrides this menu."
  },
  {
    day: "Wednesday", title: "Full Body Strength", time: "55–70 min",
    guideImage: "/instructions/wednesday-flow.png",
    movementGuideImage: "/instructions/wednesday-movement-guide.png",
    warmup: "3–5 min easy cardio, hip and shoulder mobility, then 1–3 progressive warm-up sets for the first movement.",
    warmupSteps: [
      ["Treadmill Walk","5 min","Easy pace · RPE 3–4"],
      ["Cat–Cow","6 slow reps","Move gently through a comfortable range"],
      ["Open Book","6 reps / side","Follow the hand with your eyes"],
      ["Wall Slides","8 reps","Keep ribs stacked and neck relaxed"],
      ["Light Cable Row","1 × 12","Use a very light weight"],
      ["Box Squat","1 × 8","Bodyweight · controlled depth"],
    ],
    warmupCheck: "Upper back and neck should be 0–2/10 or better. If 3–4/10, reduce load or range. If 5+/10, sharp, radiating or worsening, stop.",
    exercises: [
      ["Hack squat or goblet squat to box","3 × 8–10","Empty sled or 5–15 lb trial","2 min","3–1–1–0","Use pain-free depth; keep heels down and knees tracking."],
      ["Chest-supported row","3 × 8–12","Lightest setting → RPE 6–7","90 sec","2–1–2–0","Keep chest supported, wrists neutral and neck long."],
      ["Machine chest press","3 × 8–12","Lightest setting → RPE 6–7","90–120 sec","3–0–1–0","Handles at mid-chest; wrists stacked; exhale to press."],
      ["Cable pull-through or light RDL","2 × 10–12","Very light trial","90 sec","3–1–1–0","Hips travel back; stop before the back rounds."],
      ["Neutral-grip lat pulldown","2 × 8–12","Lightest setting → RPE 6–7","90 sec","2–1–2–0","Pull in front with ribs stacked; do not swing."],
      ["Dead bug","2 × 6–10/side","Bodyweight","45–60 sec","3-sec reach","Long exhale; move only as far as the trunk stays controlled."],
    ],
    cooldown: "3–6 min easy walking and relaxed chest, hip and lat mobility."
  },
  {
    day: "Thursday", title: "Pelvic Floor, Deep Core & Mobility", time: "25–40 min",
    guideImage: "/instructions/thursday-flow.png",
    movementGuideImage: "/instructions/thursday-movement-guide.png",
    techniqueImage: "/instructions/posterior-pelvic-tilt-technique.png",
    techniqueTitle: "Posterior pelvic tilt",
    techniqueText: "Exhale gently, let the ribs soften down, then make a small pelvic tuck so the lower back softly meets the mat. Use light abdominal and glute effort, keep breathing, and fully relax between reps.",
    warmup: "Begin with relaxed 360° breathing. Do not hold your breath or force maximal contractions.",
    exercises: [
      ["360° diaphragmatic breathing","2 × 5 breaths","Bodyweight","30 sec","Slow","Expand ribs and abdomen, then exhale without bearing down."],
      ["Contract and fully relax","2 × 5 gentle reps","Bodyweight","30 sec","Exhale with effort","Use a gentle contraction and allow complete relaxation."],
      ["Posterior pelvic tilt","3 × 10–15","Light effort · about 50–60%","30–45 sec","5-sec hold","Exhale, gently tuck, keep the neck relaxed, then fully release."],
      ["Heel slide","2 × 6–10/side","Bodyweight","45 sec","Slow","Keep ribs and pelvis controlled; reduce range if needed."],
      ["Bird dog","2 × 6–8/side","Bodyweight","45 sec","3-sec reach","Avoid pelvic rotation; use bench or forearm support for wrist comfort."],
      ["Side plank from knees","2 × 15–30 sec/side","Bodyweight","45 sec","Steady hold","Breathe normally and keep head aligned."],
      ["Hip flexor, adductor and open-book mobility","2 rounds","Bodyweight","As needed","Slow","Use a comfortable range without forcing."],
    ],
    cooldown: "Finish with relaxed breathing. Stop for pelvic pain, worsening leaking, heaviness or difficulty relaxing."
  },
  {
    day: "Friday", title: "Upper Body Strength", time: "55–70 min",
    guideImage: "/instructions/friday-flow.png",
    movementGuideImage: "/instructions/friday-movement-guide.png",
    warmup: "3–5 min easy cardio, shoulder circles and light cable rows, then progressive warm-up sets for the first pull.",
    exercises: [
      ["Chest-supported row","3 × 8–12","Lightest setting → RPE 6–7","90 sec","2–1–2–0","Chest supported; shoulders away from ears."],
      ["Machine chest press","3 × 8–12","Lightest setting → RPE 6–7","90–120 sec","3–0–1–0","Keep back and feet supported; avoid excessive elbow flare."],
      ["Neutral-grip lat pulldown","3 × 8–12","Lightest setting → RPE 6–7","90 sec","2–1–2–0","Pull toward upper chest without swinging."],
      ["Reverse pec deck","2 × 12–15","Lightest setting","60–75 sec","2–1–2–0","Keep chest supported and range controlled."],
      ["Cable lateral raise","2 × 10–15/side","Lowest load","60 sec","2–0–2–0","Raise in a comfortable plane without shrugging."],
      ["Rope triceps pressdown","2 × 10–15","Lightest setting","60–75 sec","2–0–2–0","Keep elbows by ribs and wrists neutral."],
      ["Hammer curl","2 × 10–15","2–5 lb/hand trial","60 sec","2–0–2–0","Keep neutral wrists; do not swing."],
    ],
    cooldown: "3–6 min gentle chest, upper-back and forearm mobility with relaxed breathing."
  },
  {
    day: "Saturday", title: "Optional Recovery", time: "20–45 min",
    guideImage: "/instructions/saturday-flow.png",
    movementGuideImage: "/instructions/saturday-movement-guide.png",
    warmup: "Start easier than you think you need and check energy, soreness and joint comfort.",
    exercises: [
      ["Easy walk, bike or gentle yoga","20–45 min","Conversational pace, RPE 3–5","As needed","Easy","Finish feeling better than you started."],
      ["Recovery mobility circuit","1–2 easy rounds","Bodyweight","As needed","Slow","Choose comfortable hip, thoracic and shoulder mobility."],
    ],
    cooldown: "Slow the pace for 3–5 minutes and finish with calm breathing."
  },
  {
    day: "Sunday", title: "Recovery & Weekly Review", time: "10–30 min",
    guideImage: "/instructions/sunday-flow.png",
    movementGuideImage: "/instructions/sunday-movement-guide.png",
    warmup: "No formal warm-up required. Choose easy movement only if it supports recovery.",
    exercises: [
      ["Easy movement","As desired","RPE 2–4","As needed","Easy","No compensatory workout and no need to make up missed sessions."],
      ["Weekly review","5–10 min","Reflect, do not judge","—","—","Review recovery, technique, adherence and one useful change for next week."],
    ],
    cooldown: "Set one clear next action for Monday and prioritize sleep, hydration and preparation."
  },
];

const groceries = [
  ["Protein","Chicken breast","1.5 lb raw","Costco","Check stock"],
  ["Protein","Salmon fillets","12-14 oz raw","Costco / regular","Buy"],
  ["Protein","Shrimp","12 oz frozen","Trader Joe's","Buy"],
  ["Protein","93% lean ground turkey","1.5 lb raw","Costco / regular","Buy"],
  ["Protein","93% lean beef","12 oz raw","Regular store","Buy"],
  ["Dairy","Plain Greek yogurt","2 × 32 oz tubs","Costco","Check stock"],
  ["Dairy","Low-fat cottage cheese","24 oz","Regular / TJ's","Buy"],
  ["Dairy","Eggs + egg whites","6 eggs + 16 oz whites","Costco / regular","Check stock"],
  ["Produce","Broccoli","2.5 lb","Costco","Buy"],
  ["Produce","Spinach","10 oz","Costco / TJ's","Buy"],
  ["Produce","Bell peppers","8 medium","Costco","Buy"],
  ["Produce","Cucumber","5 medium","Costco / regular","Check stock"],
  ["Produce","Tomatoes","8 medium","Costco / regular","Check stock"],
  ["Fruit","Mixed berries","6 cups","Costco","Buy"],
  ["Fruit","Kiwi","6","Costco / regular","Check stock"],
  ["Fruit","Apples + bananas","4 apples + 2 bananas","Regular store","Buy"],
  ["Carbs","Quinoa","2 cups dry","Costco","Check stock"],
  ["Carbs","Brown rice","2 cups dry","Costco","Buy"],
  ["Carbs","Rolled oats","3 cups dry","Costco","Buy"],
  ["Carbs","Sweet potatoes","2.5 lb","Costco / regular","Buy"],
  ["Fats","Avocados","4 medium","Costco / regular","Buy"],
  ["Fats","Walnuts + almonds","4 oz each","Costco","Buy"],
];

const prep = [
  ["0-10","Preheat + grains","Heat oven to 425 F. Start quinoa and brown rice."],
  ["10-25","Season + shape","Season chicken, salmon and beef. Shape turkey meatballs."],
  ["15-45","Roast + bake","Roast vegetables and sweet potatoes. Cook poultry to 165 F."],
  ["35-55","Cold prep","Chop cold produce and mix yogurt sauces."],
  ["50-70","Quick-cook","Stir-fry beef. Cook shrimp until opaque and 145 F."],
  ["70-90","Cool + portion","Label 3-4 day servings and freeze later-week portions."],
];

function Macro({value,label}:{value:string,label:string}) {
  return <div className="macro"><strong>{value}</strong><span>{label}</span></div>
}

export default function Home() {
  return (
    <main>
      <nav className="topbar">
        <a className="brand" href="#top"><span>BF</span>Bahar Fitness & Nutrition Agent</a>
        <div className="navlinks">
          <a href="#product-demo">Demo</a><a href="#workouts">Workouts</a><a href="#log">Log</a><a href="#week">Week</a><a href="#meal-match">Find a meal</a><a href="#recipes">Recipes</a><a href="#grocery">Grocery</a><a href="#prep">Prep</a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-image"><img src="/meals/meal_prep_scene.png" alt="Prepared chicken, grains and vegetables in glass containers" /></div>
        <div className="hero-copy">
          <p className="eyebrow">JULY 23-29, 2026</p>
          <h1>Your fitness.<br/>Your nutrition.<br/><em>One place.</em></h1>
          <p>A responsive home for your meal plan, recipes, groceries, preparation, food log and exercise history.</p>
          <a className="button" href="#log">Log today <span>↓</span></a>
          <a href="#product-demo" style={{color:"inherit",display:"inline-block",marginTop:16,fontWeight:700}}>Watch the product demo →</a>
        </div>
      </section>

      <MotionDemo />

      <section className="dashboard section">
        <div className="section-heading">
          <div><p className="eyebrow">YOUR STARTING RANGE</p><h2>Fuel the work. Support the recovery.</h2></div>
          <p>Maintenance-oriented estimates, not strict limits. Adjust from hunger, energy, training and multi-week trends.</p>
        </div>
        <div className="macro-grid">
          <Macro value="1,600-1,700" label="calories"/><Macro value="130-140 g" label="protein"/><Macro value="165-190 g" label="carbs"/><Macro value="45-55 g" label="healthy fats"/><Macro value="30-40 g" label="fiber"/>
        </div>
        <div className="approach-grid">
          <article><span>STRENGTH DAYS</span><h3>Carbs near training</h3><p>Use the higher end of the range and keep a complete protein at every meal.</p></article>
          <article><span>RECOVERY DAYS</span><h3>Protein stays steady</h3><p>Use slightly smaller starch portions while preserving produce, fats and hydration.</p></article>
          <article><span>DAILY BASICS</span><h3>2.5-3 L water</h3><p>Creatine 3-5 g daily if already tolerated. Whey is optional, not required.</p></article>
        </div>
      </section>

      <section className="workouts section" id="workouts">
        <div className="section-heading">
          <div><p className="eyebrow">COMPLETE WEEKLY PROGRAM</p><h2>Train with a clear plan</h2></div>
          <p>Start conservatively, keep 2–4 reps in reserve and log the machine, settings and load. Modify or stop any movement that causes sharp, radiating or worsening symptoms.</p>
        </div>
        <div className="workout-list">
          {workouts.map((workout, dayIndex) =>
            <details className="workout-day" key={workout.day} open={dayIndex === 0}>
              <summary>
                <span className="workout-number">{String(dayIndex + 1).padStart(2,"0")}</span>
                <span><small>{workout.day}</small><strong>{workout.title}</strong></span>
                <b>{workout.time}</b>
              </summary>
              <div className="workout-content">
                <div className="readiness-card">
                  <div><span>BEFORE YOU START</span><strong>Quick readiness check</strong></div>
                  <p>Sleep · energy · soreness · joint or neck pain · hydration</p>
                  <small><b>0–2</b> continue if stable · <b>3–4</b> reduce load or range · <b>5+</b> or sharp/radiating pain: stop</small>
                  <a href="#readiness">Log readiness ↓</a>
                </div>
                <div className="form-check-card">
                  <div><span>POSTURE CHECK</span><strong>Set your position before adding load</strong></div>
                  <ul>
                    <li>Head and neck neutral</li>
                    <li>Ribs stacked over pelvis</li>
                    <li>Feet, knees and wrists aligned</li>
                    <li>Smooth, pain-free range</li>
                  </ul>
                  <p>Use a mirror or a short side-view video when safe. If posture changes, reduce the load or range—do not force the rep.</p>
                </div>
                <div className="session-note"><span>WARM-UP</span><p>{workout.warmup}</p></div>
                <div className="flow-visual">
                  <div className="flow-label"><span>STEP 1</span><strong>Visual warm-up instructions</strong></div>
                  <div className="flow-crop warmup"><img src={workout.guideImage} alt={`${workout.day} warm-up exercise instructions`}/><span className="sequence-arrow">FOLLOW LEFT <b>→</b> RIGHT</span></div>
                </div>
                {workout.warmupSteps && <div className="warmup-block">
                  <div className="warmup-title"><span>STEP 1</span><strong>Warm-up · 12–15 min</strong></div>
                  <div className="warmup-grid">
                    {workout.warmupSteps.map(([name,dose,cue], warmupIndex) =>
                      <article key={name}>
                        <span>{warmupIndex + 1}</span>
                        <h3>{name}</h3>
                        <strong>{dose}</strong>
                        <p>{cue}</p>
                      </article>
                    )}
                  </div>
                  <p className="warmup-check"><b>✓ After warm-up:</b> {workout.warmupCheck}</p>
                </div>}
                <div className={dayIndex === 0 ? "visual-exercise-grid" : "exercise-table"}>
                  {dayIndex !== 0 && <div className="exercise-head"><span>Exercise</span><span>Work</span><span>Start / effort</span><span>Rest</span><span>Tempo</span></div>}
                  {workout.exercises.map(([name,work,start,rest,tempo,cue,image], exerciseIndex) =>
                    dayIndex === 0 ? <article className="visual-exercise-card" key={name}>
                      <div className="instruction-image">
                        <img src={image} alt={`${name} start and finish positions`}/>
                        <span className="start-label">START</span><span className="finish-label">FINISH</span>
                        <i className="posture-pointer start-posture">POSTURE ✓ <b>↘</b></i>
                        <i className="posture-pointer finish-posture"><b>↙</b> POSTURE ✓</i>
                        <b className="movement-arrow" aria-hidden="true">→</b>
                      </div>
                      <div className="visual-exercise-body">
                        <p className="exercise-kicker">EXERCISE {exerciseIndex + 1}</p>
                        <h3>{name}</h3>
                        <div className="exercise-metrics">
                          <div><strong>{work}</strong><span>SETS × REPS</span></div>
                          <div><strong>{start}</strong><span>LOAD / EFFORT</span></div>
                          <div><strong>{rest}</strong><span>REST</span></div>
                          <div><strong>{tempo}</strong><span>TEMPO</span></div>
                        </div>
                        <p className="coach-cue"><b>Coach&apos;s cue:</b> {cue}</p>
                        <p className="posture-cue"><b>Form check:</b> neutral neck · ribs stacked · joints aligned · controlled return</p>
                        <details className="setup-guide"><summary>Setup & safety instructions</summary><p>Adjust the machine to fit your body, complete one easy rehearsal set, and use a pain-free range. Exhale through the effort and keep the final reps smooth. Reduce the load if your posture changes.</p></details>
                        <ExerciseLogLink name={name} work={work} />
                      </div>
                    </article> :
                    <article className="exercise-row" key={name}>
                      <div className="exercise-name"><span>{String(exerciseIndex + 1).padStart(2,"0")}</span><div><h3>{name}</h3><p>{cue}</p></div></div>
                      <strong data-label="Work">{work}</strong>
                      <strong data-label="Start / effort">{start}</strong>
                      <strong data-label="Rest">{rest}</strong>
                      <strong data-label="Tempo">{tempo}</strong><ExerciseLogLink name={name} work={work} />
                    </article>
                  )}
                </div>
                {"movementGuideImage" in workout && workout.movementGuideImage && <article className="movement-guide">
                  <div className="flow-label"><span>STEP 2</span><strong>Main workout · visual demonstrations</strong></div>
                  <div className="movement-guide-image">
                    <img src={workout.movementGuideImage} alt={`${workout.day} main workout movement demonstrations`}/>
                    <span>GREEN ARROWS SHOW THE MOVEMENT</span>
                  </div>
                  <p>Match the numbered exercise list above to the panels from left to right. Set your posture first, move slowly in the arrow direction, and return with control.</p>
                </article>}
                {"techniqueImage" in workout && workout.techniqueImage && <article className="technique-guide">
                  <div className="technique-guide-image">
                    <img src={workout.techniqueImage} alt={`${workout.techniqueTitle} visual instructions`}/>
                    <span>FOLLOW THE ARROWS</span>
                  </div>
                  <div>
                    <p className="eyebrow">TECHNIQUE SPOTLIGHT</p>
                    <h3>{workout.techniqueTitle}</h3>
                    <p>{workout.techniqueText}</p>
                    <small>Stop or reduce the range if symptoms reach 3–4/10. Stop for 5+/10, sharp, radiating, worsening pain, numbness or tingling.</small>
                  </div>
                </article>}
                <div className="flow-visual cooldown-visual">
                  <div className="flow-label"><span>STEP 3</span><strong>Visual cool-down instructions</strong></div>
                  <div className="flow-crop cooldown"><img src={workout.guideImage} alt={`${workout.day} cool-down exercise instructions`}/><span className="sequence-arrow">FOLLOW LEFT <b>→</b> RIGHT</span></div>
                </div>
                <div className="session-note cooldown"><span>COOL-DOWN</span><p>{workout.cooldown}</p></div>
                <a className="workout-log-link" href="#log">Log this workout ↓</a>
              </div>
            </details>
          )}
        </div>
      </section>

      <Tracker />

      <section className="week section" id="week">
        <div className="section-heading"><div><p className="eyebrow">SEVEN-DAY PLAN</p><h2>Your week at a glance</h2></div><p>Three meals and two snacks daily. Check each item as you go.</p></div>
        <div className="days-grid">{days.map((d,i)=>
          <article className="day-card" key={d.day}>
            <div className="day-top"><div><span>DAY {i+1}</span><h3>{d.day}</h3></div><strong>{d.date}</strong></div>
            <p className="training">{d.training}</p><p className="day-total">{d.total}</p>
            <ul>{d.foods.map(food=><li key={food}><label><input type="checkbox"/><span>{food}</span></label></li>)}</ul>
          </article>
        )}</div>
      </section>

      <MealMatch recipes={Object.values(meals)} />

      <section className="recipes section" id="recipes">
        <div className="section-heading"><div><p className="eyebrow">RECIPE LIBRARY</p><h2>Practical, repeatable meals</h2></div><p>All protein and grain amounts clearly identify cooked or dry/raw measurements.</p></div>
        <div className="recipe-grid">{Object.values(meals).map(m=>
          <article className="recipe-card" key={m.name}>
            <img src={m.image} alt={m.name}/>
            <div className="recipe-body">
              <div className="recipe-title"><h3>{m.name}</h3><span>{m.cal} cal</span></div>
              <div className="chips"><b>{m.p}P</b><b>{m.c}C</b><b>{m.f}F</b><b>{m.fiber} fiber</b></div>
              <p><strong>Serving</strong> {m.serving}</p>
              <details><summary>Prep and storage</summary><p><strong>Method</strong> {m.method}</p><p><strong>Store</strong> {m.store}</p></details>
            </div>
          </article>
        )}</div>
      </section>

      <section className="grocery section" id="grocery">
        <div className="section-heading"><div><p className="eyebrow">SHOPPING LIST</p><h2>One efficient grocery haul</h2></div><p>Primary quantities serve Bahar only. Check commonly stocked foods before buying.</p></div>
        <div className="grocery-list">{groceries.map(([cat,item,qty,store,status])=>
          <label className="grocery-row" key={item}><input type="checkbox"/><span className="cat">{cat}</span><strong>{item}</strong><span>{qty}</span><small>{store} · {status}</small></label>
        )}</div>
        <div className="cost"><strong>Estimated mixed-store range</strong><span>$120-$170</span><p>Broad July 2026 planning range before pantry staples; package size, region and sales vary.</p></div>
      </section>

      <section className="prep section" id="prep">
        <div className="prep-hero"><img src="/meals/meal_prep_scene.png" alt="Weekly meal preparation containers"/><div><p className="eyebrow">60-90 MINUTES</p><h2>Prep once.<br/>Make the week easier.</h2></div></div>
        <div className="timeline">{prep.map(([time,title,text])=><article key={time}><b>{time}</b><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
        <div className="safety-grid">
          <article><h3>Cool</h3><p>Use shallow containers and refrigerate within 2 hours.</p></article>
          <article><h3>Store</h3><p>Keep 3-4 day portions refrigerated; freeze later-week portions.</p></article>
          <article><h3>Reheat</h3><p>Reheat leftovers to 165 F. Add sauces and avocado afterward.</p></article>
        </div>
      </section>

      <section className="learn section">
        <div className="section-heading"><div><p className="eyebrow">QUICK COACHING</p><h2>Flexible, not fragile</h2></div></div>
        <div className="learn-grid">
          <article><span>01</span><h3>Protein</h3><p>Supports muscle repair and preservation. Spread it across the day.</p></article>
          <article><span>02</span><h3>Fiber</h3><p>Supports fullness and digestion. Increase gradually and pair with fluids.</p></article>
          <article><span>03</span><h3>Creatine</h3><p>3-5 g daily is a common dose for healthy adults. Timing is flexible.</p></article>
          <article><span>04</span><h3>One larger meal?</h3><p>Return to normal at the next meal. No punishment or compensation.</p></article>
        </div>
      </section>

      <section className="review section">
        <div><p className="eyebrow">WEEKLY REVIEW</p><h2>Keep what worked.<br/>Change one thing.</h2><p>Celebrate preparation, recovery choices and honest logging.</p></div>
        <form className="review-form">
          {["Meals I enjoyed","Hunger and energy","Training performance","Digestion and recovery","Grocery waste","One change next week"].map(x=><label key={x}>{x}<textarea rows={2} placeholder="Write a quick note…"/></label>)}
        </form>
      </section>

      <footer><div className="brand"><span>BF</span>Bahar Fitness & Nutrition Agent</div><p>Consistency builds the structure. Nourishment builds the strength.</p><a href="#top">Back to top ↑</a></footer>
    </main>
  );
}
import Tracker, { ExerciseLogLink } from "./Tracker";
import MotionDemo from "./MotionDemo";
import MealMatch from "./MealMatch";
