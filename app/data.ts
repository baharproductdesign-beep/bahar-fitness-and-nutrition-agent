export type MealId =
  | "yogurt"
  | "omelet"
  | "oats"
  | "chicken"
  | "wrap"
  | "shrimp"
  | "salmon"
  | "beef"
  | "turkey";

export type MealCategory = "Breakfast" | "Lunch" | "Dinner" | "Snack" | "Dessert";

export type GroceryAddition = {
  category: string;
  item: string;
  qty: string;
  store: string;
  status: string;
};

export type MealRecipe = {
  id: MealId;
  name: string;
  defaultMeal: MealCategory;
  image: string;
  cal: number;
  p: number;
  c: number;
  f: number;
  fiber: number;
  serving: string;
  method: string;
  store: string;
  ingredients: GroceryAddition[];
};

export type PlannedFoodItem = {
  label: string;
  meal: MealCategory;
  food: string;
  calories: number;
  protein: number;
};

export type DayPlan = {
  day: string;
  date: string;
  weekdayIndex: number;
  training: string;
  total: string;
  foods: PlannedFoodItem[];
};

export type WorkoutExercise = [
  name: string,
  work: string,
  start: string,
  rest: string,
  tempo: string,
  cue: string,
  image?: string,
];

export type WorkoutDay = {
  day: string;
  weekdayIndex: number;
  title: string;
  time: string;
  guideImage: string;
  movementGuideImage?: string;
  techniqueImage?: string;
  techniqueTitle?: string;
  techniqueText?: string;
  warmup: string;
  warmupSteps?: [string, string, string][];
  warmupCheck?: string;
  exercises: WorkoutExercise[];
  cooldown: string;
};

export const macroTargets = {
  caloriesLabel: "1,600–1,700",
  caloriesMin: 1600,
  caloriesMax: 1700,
  proteinLabel: "130–140 g",
  proteinMin: 130,
  proteinMax: 140,
};

export const meals: Record<MealId, MealRecipe> = {
  yogurt: {
    id: "yogurt",
    name: "Greek Yogurt Berry-Oat Bowl",
    defaultMeal: "Breakfast",
    image: "/meals/yogurt_berry_oat_bowl.png",
    cal: 350,
    p: 30,
    c: 48,
    f: 8,
    fiber: 9,
    serving: "1 cup Greek yogurt, 1/3 cup dry oats, 1 cup berries/kiwi, 1 tsp chia, 2 tsp walnuts",
    method: "Layer yogurt, oats and fruit. Finish with chia and walnuts.",
    store: "Prep fruit 2 days ahead; assemble before eating.",
    ingredients: [
      { category: "Dairy", item: "Plain Greek yogurt", qty: "1 cup / serving", store: "Costco", status: "Recipe: Berry-Oat Bowl" },
      { category: "Carbs", item: "Rolled oats", qty: "1/3 cup dry", store: "Costco", status: "Recipe: Berry-Oat Bowl" },
      { category: "Fruit", item: "Mixed berries & kiwi", qty: "1 cup", store: "Costco / regular", status: "Recipe: Berry-Oat Bowl" },
      { category: "Fats", item: "Chia seeds & walnuts", qty: "1 tsp chia + 2 tsp walnuts", store: "Costco", status: "Recipe: Berry-Oat Bowl" },
    ],
  },
  omelet: {
    id: "omelet",
    name: "Vegetable Omelet, Toast & Berries",
    defaultMeal: "Breakfast",
    image: "/meals/omelet_toast_berries.png",
    cal: 360,
    p: 29,
    c: 36,
    f: 11,
    fiber: 7,
    serving: "1 egg + 3/4 cup egg whites, 1 cup vegetables, 1 slice whole-grain toast, 1 cup strawberries",
    method: "Saute vegetables, add egg mixture and fold. Serve with toast and berries.",
    store: "Best fresh; chop vegetables up to 3 days ahead.",
    ingredients: [
      { category: "Dairy", item: "Eggs + liquid egg whites", qty: "1 egg + 3/4 cup whites", store: "Costco / regular", status: "Recipe: Veggie Omelet" },
      { category: "Produce", item: "Spinach & bell peppers", qty: "1 cup chopped", store: "Costco", status: "Recipe: Veggie Omelet" },
      { category: "Carbs", item: "Whole-grain bread", qty: "1 slice", store: "Regular / TJ's", status: "Recipe: Veggie Omelet" },
      { category: "Fruit", item: "Strawberries", qty: "1 cup", store: "Costco / regular", status: "Recipe: Veggie Omelet" },
    ],
  },
  oats: {
    id: "oats",
    name: "Overnight Oats with Greek Yogurt",
    defaultMeal: "Breakfast",
    image: "/meals/yogurt_berry_oat_bowl.png",
    cal: 370,
    p: 29,
    c: 52,
    f: 8,
    fiber: 10,
    serving: "1/2 cup dry oats, 3/4 cup Greek yogurt, 1/2 banana, 1/2 cup berries, 1 tsp chia",
    method: "Stir oats, yogurt and chia; chill overnight. Add fruit in the morning.",
    store: "Refrigerate sealed up to 3 days.",
    ingredients: [
      { category: "Carbs", item: "Rolled oats", qty: "1/2 cup dry", store: "Costco", status: "Recipe: Overnight Oats" },
      { category: "Dairy", item: "Plain Greek yogurt", qty: "3/4 cup", store: "Costco", status: "Recipe: Overnight Oats" },
      { category: "Fruit", item: "Bananas & mixed berries", qty: "1/2 banana + 1/2 cup berries", store: "Regular / Costco", status: "Recipe: Overnight Oats" },
      { category: "Fats", item: "Chia seeds", qty: "1 tsp", store: "Pantry", status: "Recipe: Overnight Oats" },
    ],
  },
  chicken: {
    id: "chicken",
    name: "Mediterranean Chicken Quinoa Bowl",
    defaultMeal: "Lunch",
    image: "/meals/chicken_quinoa_bowl.png",
    cal: 430,
    p: 36,
    c: 48,
    f: 11,
    fiber: 10,
    serving: "4 oz cooked chicken, 3/4 cup cooked quinoa, 1.5 cups vegetables, 1/4 avocado, 2 Tbsp yogurt sauce",
    method: "Layer quinoa, vegetables and chicken; add avocado and sauce.",
    store: "Refrigerate base 3-4 days; keep sauce separate.",
    ingredients: [
      { category: "Protein", item: "Chicken breast", qty: "5–6 oz raw (4 oz cooked)", store: "Costco", status: "Recipe: Chicken Quinoa Bowl" },
      { category: "Carbs", item: "Quinoa", qty: "3/4 cup cooked", store: "Costco", status: "Recipe: Chicken Quinoa Bowl" },
      { category: "Produce", item: "Cucumber, tomatoes & greens", qty: "1.5 cups", store: "Costco / regular", status: "Recipe: Chicken Quinoa Bowl" },
      { category: "Fats", item: "Avocado", qty: "1/4 medium", store: "Costco / regular", status: "Recipe: Chicken Quinoa Bowl" },
    ],
  },
  wrap: {
    id: "wrap",
    name: "Turkey Avocado Crunch Wrap",
    defaultMeal: "Lunch",
    image: "/meals/chicken_quinoa_bowl.png",
    cal: 420,
    p: 34,
    c: 42,
    f: 14,
    fiber: 8,
    serving: "1 whole-wheat tortilla, 4 oz cooked turkey, 1/4 avocado, 1 cup vegetables, 2 Tbsp yogurt sauce",
    method: "Layer, roll tightly and toast seam-side down.",
    store: "Store filling 3 days; assemble within 12 hours.",
    ingredients: [
      { category: "Protein", item: "Lean ground or sliced turkey", qty: "4 oz cooked", store: "Costco / regular", status: "Recipe: Turkey Wrap" },
      { category: "Carbs", item: "Whole-wheat tortillas", qty: "1 large tortilla", store: "Regular / TJ's", status: "Recipe: Turkey Wrap" },
      { category: "Produce", item: "Crunchy greens & cucumber", qty: "1 cup", store: "Costco / regular", status: "Recipe: Turkey Wrap" },
      { category: "Fats", item: "Avocado", qty: "1/4 medium", store: "Costco / regular", status: "Recipe: Turkey Wrap" },
    ],
  },
  shrimp: {
    id: "shrimp",
    name: "Shrimp Quinoa Lime Bowl",
    defaultMeal: "Lunch",
    image: "/meals/shrimp_quinoa_bowl.png",
    cal: 445,
    p: 36,
    c: 48,
    f: 13,
    fiber: 9,
    serving: "5 oz cooked shrimp, 3/4 cup cooked quinoa, 1.5 cups vegetables, 1/4 avocado, 2 Tbsp lime-yogurt sauce",
    method: "Warm shrimp and quinoa; add vegetables, avocado and sauce.",
    store: "Refrigerate cooked shrimp up to 3 days.",
    ingredients: [
      { category: "Protein", item: "Shrimp (peeled)", qty: "5 oz cooked", store: "Trader Joe's", status: "Recipe: Shrimp Lime Bowl" },
      { category: "Carbs", item: "Quinoa", qty: "3/4 cup cooked", store: "Costco", status: "Recipe: Shrimp Lime Bowl" },
      { category: "Produce", item: "Bell peppers, greens & lime", qty: "1.5 cups + 1 lime", store: "Costco / regular", status: "Recipe: Shrimp Lime Bowl" },
      { category: "Fats", item: "Avocado", qty: "1/4 medium", store: "Costco / regular", status: "Recipe: Shrimp Lime Bowl" },
    ],
  },
  salmon: {
    id: "salmon",
    name: "Baked Salmon, Broccoli & Sweet Potato",
    defaultMeal: "Dinner",
    image: "/meals/salmon_broccoli_sweet_potato.png",
    cal: 520,
    p: 35,
    c: 44,
    f: 22,
    fiber: 10,
    serving: "5 oz cooked salmon, 2 cups broccoli, 8 oz cooked sweet potato, 1 tsp olive oil",
    method: "Roast vegetables at 425 F; add salmon for the final 12-15 minutes.",
    store: "Refrigerate up to 3 days; reheat gently.",
    ingredients: [
      { category: "Protein", item: "Salmon fillets", qty: "6 oz raw (5 oz cooked)", store: "Costco / regular", status: "Recipe: Salmon Dinner" },
      { category: "Produce", item: "Broccoli florets", qty: "2 cups", store: "Costco", status: "Recipe: Salmon Dinner" },
      { category: "Carbs", item: "Sweet potato", qty: "8 oz cooked", store: "Costco / regular", status: "Recipe: Salmon Dinner" },
      { category: "Fats", item: "Olive oil", qty: "1 tsp", store: "Pantry", status: "Recipe: Salmon Dinner" },
    ],
  },
  beef: {
    id: "beef",
    name: "Lean Beef Vegetable Rice Stir-Fry",
    defaultMeal: "Dinner",
    image: "/meals/beef_vegetable_rice.png",
    cal: 490,
    p: 37,
    c: 52,
    f: 15,
    fiber: 9,
    serving: "4 oz cooked lean beef, 3/4 cup cooked brown rice, 2 cups vegetables, 1 tsp oil",
    method: "Sear beef, stir-fry vegetables and serve over rice.",
    store: "Refrigerate 3-4 days or freeze up to 2 months.",
    ingredients: [
      { category: "Protein", item: "93% lean ground or sliced beef", qty: "5 oz raw (4 oz cooked)", store: "Regular store", status: "Recipe: Beef Stir-Fry" },
      { category: "Carbs", item: "Brown rice", qty: "3/4 cup cooked", store: "Costco", status: "Recipe: Beef Stir-Fry" },
      { category: "Produce", item: "Broccoli & bell peppers", qty: "2 cups", store: "Costco", status: "Recipe: Beef Stir-Fry" },
    ],
  },
  turkey: {
    id: "turkey",
    name: "Turkey Meatballs, Rice & Roasted Vegetables",
    defaultMeal: "Dinner",
    image: "/meals/turkey_meatballs_vegetables.png",
    cal: 455,
    p: 38,
    c: 50,
    f: 13,
    fiber: 9,
    serving: "5 meatballs from 5 oz raw turkey, 2/3 cup cooked rice, 2 cups vegetables, 1/3 cup tomato sauce",
    method: "Bake meatballs at 400 F to 165 F; serve with vegetables, rice and sauce.",
    store: "Refrigerate 3-4 days; freeze meatballs up to 2 months.",
    ingredients: [
      { category: "Protein", item: "93% lean ground turkey", qty: "5 oz raw", store: "Costco / regular", status: "Recipe: Turkey Meatballs" },
      { category: "Carbs", item: "Brown rice", qty: "2/3 cup cooked", store: "Costco", status: "Recipe: Turkey Meatballs" },
      { category: "Produce", item: "Roasted vegetables & tomato sauce", qty: "2 cups veg + 1/3 cup sauce", store: "Costco / regular", status: "Recipe: Turkey Meatballs" },
    ],
  },
};

export const mealList: MealRecipe[] = Object.values(meals);

export const quickSnackPresets: PlannedFoodItem[] = [
  { label: "Apple & Almonds", meal: "Snack", food: "Apple & Almonds", calories: 200, protein: 6 },
  { label: "Cottage Cheese + Kiwi", meal: "Snack", food: "Cottage Cheese + Kiwi", calories: 170, protein: 18 },
  { label: "Berry Yogurt Cup", meal: "Snack", food: "Berry Yogurt Cup", calories: 160, protein: 16 },
  { label: "Vegetables + Yogurt Dip", meal: "Snack", food: "Vegetables + Yogurt Dip", calories: 130, protein: 10 },
];

export const days: DayPlan[] = [
  {
    day: "Thursday",
    date: "Jul 23",
    weekdayIndex: 4,
    training: "Deep Core & Mobility",
    total: "1,650 cal · 131P · 195C · 46F · 39 fiber",
    foods: [
      { label: "Greek Yogurt Berry-Oat Bowl", meal: "Breakfast", food: meals.yogurt.name, calories: meals.yogurt.cal, protein: meals.yogurt.p },
      { label: "Shrimp Quinoa Lime Bowl", meal: "Lunch", food: meals.shrimp.name, calories: meals.shrimp.cal, protein: meals.shrimp.p },
      { label: "Turkey Meatballs", meal: "Dinner", food: meals.turkey.name, calories: meals.turkey.cal, protein: meals.turkey.p },
      { label: "Apple & Almonds", meal: "Snack", food: "Apple & Almonds", calories: 210, protein: 7 },
      { label: "Vegetables + Yogurt Dip", meal: "Snack", food: "Vegetables + Yogurt Dip", calories: 190, protein: 20 },
    ],
  },
  {
    day: "Friday",
    date: "Jul 24",
    weekdayIndex: 5,
    training: "Upper Body Strength",
    total: "1,700 cal · 133P · 166C · 56F · 35 fiber",
    foods: [
      { label: "Vegetable Omelet", meal: "Breakfast", food: meals.omelet.name, calories: meals.omelet.cal, protein: meals.omelet.p },
      { label: "Mediterranean Chicken Bowl", meal: "Lunch", food: meals.chicken.name, calories: meals.chicken.cal, protein: meals.chicken.p },
      { label: "Baked Salmon Dinner", meal: "Dinner", food: meals.salmon.name, calories: meals.salmon.cal, protein: meals.salmon.p },
      { label: "Cottage Cheese + Kiwi", meal: "Snack", food: "Cottage Cheese + Kiwi", calories: 195, protein: 18 },
      { label: "Berry Yogurt Cup", meal: "Snack", food: "Berry Yogurt Cup", calories: 195, protein: 15 },
    ],
  },
  {
    day: "Saturday",
    date: "Jul 25",
    weekdayIndex: 6,
    training: "Optional Recovery",
    total: "1,620 cal · 130P · 184C · 45F · 36 fiber",
    foods: [
      { label: "Overnight Oats", meal: "Breakfast", food: meals.oats.name, calories: meals.oats.cal, protein: meals.oats.p },
      { label: "Turkey Avocado Wrap", meal: "Lunch", food: meals.wrap.name, calories: meals.wrap.cal, protein: meals.wrap.p },
      { label: "Beef Stir-Fry", meal: "Dinner", food: meals.beef.name, calories: meals.beef.cal, protein: meals.beef.p },
      { label: "Berry Yogurt Cup", meal: "Snack", food: "Berry Yogurt Cup", calories: 185, protein: 16 },
      { label: "Vegetables + Light Dip", meal: "Snack", food: "Vegetables + Light Dip", calories: 155, protein: 14 },
    ],
  },
  {
    day: "Sunday",
    date: "Jul 26",
    weekdayIndex: 0,
    training: "Recovery & Review",
    total: "1,650 cal · 131P · 195C · 46F · 39 fiber",
    foods: [
      { label: "Greek Yogurt Berry-Oat Bowl", meal: "Breakfast", food: meals.yogurt.name, calories: meals.yogurt.cal, protein: meals.yogurt.p },
      { label: "Shrimp Quinoa Lime Bowl", meal: "Lunch", food: meals.shrimp.name, calories: meals.shrimp.cal, protein: meals.shrimp.p },
      { label: "Turkey Meatballs", meal: "Dinner", food: meals.turkey.name, calories: meals.turkey.cal, protein: meals.turkey.p },
      { label: "Apple & Almonds", meal: "Snack", food: "Apple & Almonds", calories: 210, protein: 7 },
      { label: "Vegetables + Yogurt Dip", meal: "Snack", food: "Vegetables + Yogurt Dip", calories: 190, protein: 20 },
    ],
  },
  {
    day: "Monday",
    date: "Jul 27",
    weekdayIndex: 1,
    training: "Lower Body Strength",
    total: "1,700 cal · 133P · 166C · 56F · 35 fiber",
    foods: [
      { label: "Vegetable Omelet", meal: "Breakfast", food: meals.omelet.name, calories: meals.omelet.cal, protein: meals.omelet.p },
      { label: "Mediterranean Chicken Bowl", meal: "Lunch", food: meals.chicken.name, calories: meals.chicken.cal, protein: meals.chicken.p },
      { label: "Baked Salmon Dinner", meal: "Dinner", food: meals.salmon.name, calories: meals.salmon.cal, protein: meals.salmon.p },
      { label: "Cottage Cheese + Kiwi", meal: "Snack", food: "Cottage Cheese + Kiwi", calories: 195, protein: 18 },
      { label: "Berry Yogurt Cup", meal: "Snack", food: "Berry Yogurt Cup", calories: 195, protein: 15 },
    ],
  },
  {
    day: "Tuesday",
    date: "Jul 28",
    weekdayIndex: 2,
    training: "Wrist Rehab & Mobility",
    total: "1,625 cal · 129P · 189C · 47F · 38 fiber",
    foods: [
      { label: "Greek Yogurt Berry-Oat Bowl", meal: "Breakfast", food: meals.yogurt.name, calories: meals.yogurt.cal, protein: meals.yogurt.p },
      { label: "Turkey Avocado Wrap", meal: "Lunch", food: meals.wrap.name, calories: meals.wrap.cal, protein: meals.wrap.p },
      { label: "Turkey Meatballs", meal: "Dinner", food: meals.turkey.name, calories: meals.turkey.cal, protein: meals.turkey.p },
      { label: "Apple & Almonds", meal: "Snack", food: "Apple & Almonds", calories: 210, protein: 7 },
      { label: "Vegetables + Yogurt Dip", meal: "Snack", food: "Vegetables + Yogurt Dip", calories: 190, protein: 20 },
    ],
  },
  {
    day: "Wednesday",
    date: "Jul 29",
    weekdayIndex: 3,
    training: "Full Body Strength",
    total: "1,680 cal · 135P · 190C · 46F · 37 fiber",
    foods: [
      { label: "Overnight Oats", meal: "Breakfast", food: meals.oats.name, calories: meals.oats.cal, protein: meals.oats.p },
      { label: "Mediterranean Chicken Bowl", meal: "Lunch", food: meals.chicken.name, calories: meals.chicken.cal, protein: meals.chicken.p },
      { label: "Beef Stir-Fry", meal: "Dinner", food: meals.beef.name, calories: meals.beef.cal, protein: meals.beef.p },
      { label: "Cottage Cheese + Kiwi", meal: "Snack", food: "Cottage Cheese + Kiwi", calories: 195, protein: 19 },
      { label: "Berry Yogurt Cup", meal: "Snack", food: "Berry Yogurt Cup", calories: 195, protein: 14 },
    ],
  },
];

export const workouts: WorkoutDay[] = [
  {
    day: "Monday",
    weekdayIndex: 1,
    title: "Lower Body Strength",
    time: "55–70 min",
    guideImage: "/instructions/monday-flow.png",
    warmup: "3–5 min easy bike or walk, then bodyweight squats, glute bridges and 1–3 light leg-press warm-up sets.",
    exercises: [
      ["Leg Press", "3 × 10–12", "Lightest setting · RPE 6–7", "90 sec", "3–1–2", "Back and pelvis supported; heels down; knees track over toes.", "/workouts/leg-press-start-finish.png"],
      ["Matrix Seated Leg Curl", "3 × 10–12", "20 lb trial · RPE 6–7", "90 sec", "2–1–3", "Align knees with the machine pivot; pull with heels and keep hips down.", "/workouts/seated-leg-curl-start-finish.png"],
      ["Hip Thrust Machine", "3 × 10–12", "Lightest setting · RPE 6–7", "90 sec", "2–1–2", "Keep your ribs stacked, chin gently tucked, and finish with your glutes—not your lower back.", "/workouts/hip-thrust-start-finish.png"],
      ["Supported Split Squat", "2 × 8/side", "Bodyweight · RPE 6", "75 sec", "3–1–2", "Use support for balance; stay tall and track the front knee over the toes.", "/workouts/supported-split-squat-start-finish.png"],
    ],
    cooldown: "3–6 min easy walking, gentle quad/hamstring mobility and relaxed breathing.",
  },
  {
    day: "Tuesday",
    weekdayIndex: 2,
    title: "Wrist Rehab, Grip & Mobility",
    time: "11–20 min",
    guideImage: "/instructions/tuesday-flow.png",
    techniqueImage: "/instructions/tuesday-wrist-technique.png",
    techniqueTitle: "Exact wrist sequence",
    techniqueText: "Support your forearm, relax your shoulder and move only through a comfortable wrist range. Use 2–3 lb only if symptoms stay stable and form remains controlled.",
    warmup: "1–2 easy minutes of wrist circles and tendon glides. Keep symptoms stable at 0–2/10.",
    exercises: [
      ["Static forearm stretch", "1 × 30 sec/side", "Gentle tension only", "20 sec", "Steady hold", "Keep the elbow comfortable and avoid forcing the wrist."],
      ["Palm-down wrist curl", "3 sets", "2–3 lb trial", "40 sec", "Slow and controlled", "Support the forearm; lift and lower through a small pain-free range."],
      ["Palm-up wrist curl", "3 sets", "2–3 lb trial", "40 sec", "Slow and controlled", "Keep the forearm supported and the shoulder relaxed."],
      ["Static wrist-flexion stretch", "1 × 30 sec/side", "Gentle tension only", "—", "Steady hold", "Use light pressure; stop for tingling, sharp pain or increasing symptoms."],
    ],
    cooldown: "Relax the hands and shoulders. Optional: 10 minutes of gentle full-body stretching. A clinician-provided rehab plan overrides this menu.",
  },
  {
    day: "Wednesday",
    weekdayIndex: 3,
    title: "Full Body Strength",
    time: "55–70 min",
    guideImage: "/instructions/wednesday-flow.png",
    movementGuideImage: "/instructions/wednesday-movement-guide.png",
    warmup: "3–5 min easy cardio, hip and shoulder mobility, then 1–3 progressive warm-up sets for the first movement.",
    warmupSteps: [
      ["Treadmill Walk", "5 min", "Easy pace · RPE 3–4"],
      ["Cat–Cow", "6 slow reps", "Move gently through a comfortable range"],
      ["Open Book", "6 reps / side", "Follow the hand with your eyes"],
      ["Wall Slides", "8 reps", "Keep ribs stacked and neck relaxed"],
      ["Light Cable Row", "1 × 12", "Use a very light weight"],
      ["Box Squat", "1 × 8", "Bodyweight · controlled depth"],
    ],
    warmupCheck: "Upper back and neck should be 0–2/10 or better. If 3–4/10, reduce load or range. If 5+/10, sharp, radiating or worsening, stop.",
    exercises: [
      ["Hack squat or goblet squat to box", "3 × 8–10", "Empty sled or 5–15 lb trial", "2 min", "3–1–1–0", "Use pain-free depth; keep heels down and knees tracking."],
      ["Chest-supported row", "3 × 8–12", "Lightest setting → RPE 6–7", "90 sec", "2–1–2–0", "Keep chest supported, wrists neutral and neck long."],
      ["Machine chest press", "3 × 8–12", "Lightest setting → RPE 6–7", "90–120 sec", "3–0–1–0", "Handles at mid-chest; wrists stacked; exhale to press."],
      ["Cable pull-through or light RDL", "2 × 10–12", "Very light trial", "90 sec", "3–1–1–0", "Hips travel back; stop before the back rounds."],
      ["Neutral-grip lat pulldown", "2 × 8–12", "Lightest setting → RPE 6–7", "90 sec", "2–1–2–0", "Pull in front with ribs stacked; do not swing."],
      ["Dead bug", "2 × 6–10/side", "Bodyweight", "45–60 sec", "3-sec reach", "Long exhale; move only as far as the trunk stays controlled."],
    ],
    cooldown: "3–6 min easy walking and relaxed chest, hip and lat mobility.",
  },
  {
    day: "Thursday",
    weekdayIndex: 4,
    title: "Pelvic Floor, Deep Core & Mobility",
    time: "25–40 min",
    guideImage: "/instructions/thursday-flow.png",
    movementGuideImage: "/instructions/thursday-movement-guide.png",
    techniqueImage: "/instructions/posterior-pelvic-tilt-technique.png",
    techniqueTitle: "Posterior pelvic tilt",
    techniqueText: "Exhale gently, let the ribs soften down, then make a small pelvic tuck so the lower back softly meets the mat. Use light abdominal and glute effort, keep breathing, and fully relax between reps.",
    warmup: "Begin with relaxed 360° breathing. Do not hold your breath or force maximal contractions.",
    exercises: [
      ["360° diaphragmatic breathing", "2 × 5 breaths", "Bodyweight", "30 sec", "Slow", "Expand ribs and abdomen, then exhale without bearing down."],
      ["Contract and fully relax", "2 × 5 gentle reps", "Bodyweight", "30 sec", "Exhale with effort", "Use a gentle contraction and allow complete relaxation."],
      ["Posterior pelvic tilt", "3 × 10–15", "Light effort · about 50–60%", "30–45 sec", "5-sec hold", "Exhale, gently tuck, keep the neck relaxed, then fully release."],
      ["Heel slide", "2 × 6–10/side", "Bodyweight", "45 sec", "Slow", "Keep ribs and pelvis controlled; reduce range if needed."],
      ["Bird dog", "2 × 6–8/side", "Bodyweight", "45 sec", "3-sec reach", "Avoid pelvic rotation; use bench or forearm support for wrist comfort."],
      ["Side plank from knees", "2 × 15–30 sec/side", "Bodyweight", "45 sec", "Steady hold", "Breathe normally and keep head aligned."],
      ["Hip flexor, adductor and open-book mobility", "2 rounds", "Bodyweight", "As needed", "Slow", "Use a comfortable range without forcing."],
    ],
    cooldown: "Finish with relaxed breathing. Stop for pelvic pain, worsening leaking, heaviness or difficulty relaxing.",
  },
  {
    day: "Friday",
    weekdayIndex: 5,
    title: "Upper Body Strength",
    time: "55–70 min",
    guideImage: "/instructions/friday-flow.png",
    movementGuideImage: "/instructions/friday-movement-guide.png",
    warmup: "3–5 min easy cardio, shoulder circles and light cable rows, then progressive warm-up sets for the first pull.",
    exercises: [
      ["Chest-supported row", "3 × 8–12", "Lightest setting → RPE 6–7", "90 sec", "2–1–2–0", "Chest supported; shoulders away from ears."],
      ["Machine chest press", "3 × 8–12", "Lightest setting → RPE 6–7", "90–120 sec", "3–0–1–0", "Keep back and feet supported; avoid excessive elbow flare."],
      ["Neutral-grip lat pulldown", "3 × 8–12", "Lightest setting → RPE 6–7", "90 sec", "2–1–2–0", "Pull toward upper chest without swinging."],
      ["Reverse pec deck", "2 × 12–15", "Lightest setting", "60–75 sec", "2–1–2–0", "Keep chest supported and range controlled."],
      ["Cable lateral raise", "2 × 10–15/side", "Lowest load", "60 sec", "2–0–2–0", "Raise in a comfortable plane without shrugging."],
      ["Rope triceps pressdown", "2 × 10–15", "Lightest setting", "60–75 sec", "2–0–2–0", "Keep elbows by ribs and wrists neutral."],
      ["Hammer curl", "2 × 10–15", "2–5 lb/hand trial", "60 sec", "2–0–2–0", "Keep neutral wrists; do not swing."],
    ],
    cooldown: "3–6 min gentle chest, upper-back and forearm mobility with relaxed breathing.",
  },
  {
    day: "Saturday",
    weekdayIndex: 6,
    title: "Optional Recovery",
    time: "20–45 min",
    guideImage: "/instructions/saturday-flow.png",
    movementGuideImage: "/instructions/saturday-movement-guide.png",
    warmup: "Start easier than you think you need and check energy, soreness and joint comfort.",
    exercises: [
      ["Easy walk, bike or gentle yoga", "20–45 min", "Conversational pace, RPE 3–5", "As needed", "Easy", "Finish feeling better than you started."],
      ["Recovery mobility circuit", "1–2 easy rounds", "Bodyweight", "As needed", "Slow", "Choose comfortable hip, thoracic and shoulder mobility."],
    ],
    cooldown: "Slow the pace for 3–5 minutes and finish with calm breathing.",
  },
  {
    day: "Sunday",
    weekdayIndex: 0,
    title: "Recovery & Weekly Review",
    time: "10–30 min",
    guideImage: "/instructions/sunday-flow.png",
    movementGuideImage: "/instructions/sunday-movement-guide.png",
    warmup: "No formal warm-up required. Choose easy movement only if it supports recovery.",
    exercises: [
      ["Easy movement", "As desired", "RPE 2–4", "As needed", "Easy", "No compensatory workout and no need to make up missed sessions."],
      ["Weekly review", "5–10 min", "Reflect, do not judge", "—", "—", "Review recovery, technique, adherence and one useful change for next week."],
    ],
    cooldown: "Set one clear next action for Monday and prioritize sleep, hydration and preparation.",
  },
];

export const groceries: [string, string, string, string, string][] = [
  ["Protein", "Chicken breast", "1.5 lb raw", "Costco", "Check stock"],
  ["Protein", "Salmon fillets", "12-14 oz raw", "Costco / regular", "Buy"],
  ["Protein", "Shrimp", "12 oz frozen", "Trader Joe's", "Buy"],
  ["Protein", "93% lean ground turkey", "1.5 lb raw", "Costco / regular", "Buy"],
  ["Protein", "93% lean beef", "12 oz raw", "Regular store", "Buy"],
  ["Dairy", "Plain Greek yogurt", "2 × 32 oz tubs", "Costco", "Check stock"],
  ["Dairy", "Low-fat cottage cheese", "24 oz", "Regular / TJ's", "Buy"],
  ["Dairy", "Eggs + egg whites", "6 eggs + 16 oz whites", "Costco / regular", "Check stock"],
  ["Produce", "Broccoli", "2.5 lb", "Costco", "Buy"],
  ["Produce", "Spinach", "10 oz", "Costco / TJ's", "Buy"],
  ["Produce", "Bell peppers", "8 medium", "Costco", "Buy"],
  ["Produce", "Cucumber", "5 medium", "Costco / regular", "Check stock"],
  ["Produce", "Tomatoes", "8 medium", "Costco / regular", "Check stock"],
  ["Fruit", "Mixed berries", "6 cups", "Costco", "Buy"],
  ["Fruit", "Kiwi", "6", "Costco / regular", "Check stock"],
  ["Fruit", "Apples + bananas", "4 apples + 2 bananas", "Regular store", "Buy"],
  ["Carbs", "Quinoa", "2 cups dry", "Costco", "Check stock"],
  ["Carbs", "Brown rice", "2 cups dry", "Costco", "Buy"],
  ["Carbs", "Rolled oats", "3 cups dry", "Costco", "Buy"],
  ["Carbs", "Sweet potatoes", "2.5 lb", "Costco / regular", "Buy"],
  ["Fats", "Avocados", "4 medium", "Costco / regular", "Buy"],
  ["Fats", "Walnuts + almonds", "4 oz each", "Costco", "Buy"],
];

export const prepSteps: [string, string, string][] = [
  ["0-10", "Preheat + grains", "Heat oven to 425 F. Start quinoa and brown rice."],
  ["10-25", "Season + shape", "Season chicken, salmon and beef. Shape turkey meatballs."],
  ["15-45", "Roast + bake", "Roast vegetables and sweet potatoes. Cook poultry to 165 F."],
  ["35-55", "Cold prep", "Chop cold produce and mix yogurt sauces."],
  ["50-70", "Quick-cook", "Stir-fry beef. Cook shrimp until opaque and 145 F."],
  ["70-90", "Cool + portion", "Label 3-4 day servings and freeze later-week portions."],
];

export const reviewPrompts = [
  "Meals I enjoyed",
  "Hunger and energy",
  "Training performance",
  "Digestion and recovery",
  "Grocery waste",
  "One change next week",
];
