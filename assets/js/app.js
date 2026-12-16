const siteMetadata = {
  libraryUpdated: "2026-12-16",
};

const recipes = [
  {
    title: "Beyond the Salad · Week 2",
    subtitle: "December 20–25, 2026 · Sunday meal plan",
    description: "Five new cuisines — Ethiopian, Thai, Italian, Middle Eastern, and Southern — cooked on Sunday for ten weekday meals, with a shopping checklist and prep timeline.",
    href: "./recipes/beyond-the-salad-week-2/",
    tags: ["Meal Plan", "Meal Prep", "Lunch", "Dinner", "WFPB", "Oil-Free", "Mastering Diabetes"],
    featured: true,
    mealPlan: true,
  },
  {
    title: "Beyond the Salad",
    subtitle: "December 13–18, 2026 · Sunday meal plan",
    description: "Cook five warm dishes on Sunday for ten weekday lunches and dinners. Includes a shopping checklist, prep timeline and freezer guide.",
    href: "./recipes/beyond-the-salad/",
    tags: ["Meal Plan", "Meal Prep", "Lunch", "Dinner", "WFPB", "Oil-Free", "Mastering Diabetes"],
    featured: true,
    mealPlan: true,
  },
  {
    title: "PGIS Black Bean & Silken Tofu Chocolate Mousse",
    subtitle: "Date-sweetened dark chocolate mousse with fresh berries",
    description: "Medjool dates sweeten this WFPB dark chocolate mousse. Black beans and silken tofu give it a creamy texture without cream, added oil or refined sugar.",
    href: "./recipes/black-bean-silken-tofu-chocolate-mousse/",
    tags: ["Dessert", "Vegan", "Oil-Free", "High Fiber", "Tofu", "WFPB", "Mastering Diabetes"],
    featured: true,
  },
  {
    title: "Mastering-Diabetes-Friendly Frozen Bean Smoothie",
    subtitle: "Frozen navy bean smoothie with wild blueberries and Medjool dates",
    description: "Frozen navy beans and wild blueberries make a thick, date-sweetened smoothie in five minutes once the beans are frozen.",
    href: "./recipes/frozen-bean-smoothie/",
    tags: ["Smoothie", "Beverage", "Breakfast", "Snack", "Vegan", "Oil-Free", "Gluten-Free", "High Fiber", "WFPB", "Mastering Diabetes"],
    featured: true,
  },
  {
    title: "Mastering-Diabetes-Friendly Black Bean Hot Chocolate",
    subtitle: "Creamy cocoa with black beans, soy milk, and Medjool dates",
    description: "Black beans give this creamy, date-sweetened hot chocolate its body. Blend and gently warm one mug in 10 minutes.",
    href: "./recipes/black-bean-hot-chocolate/",
    tags: ["Beverage", "Snack", "Vegan", "Oil-Free", "Gluten-Free", "High Fiber", "WFPB", "Mastering Diabetes"],
    featured: true,
  },
  {
    title: "Vegan Tofu & Cashew Cream Cheese",
    subtitle: "Tangy, creamy tofu and cashew spread with fresh dill",
    description:
      "Blend extra-firm tofu, soaked cashews, lemon, and white miso into a smooth vegan cream cheese. Stir in fresh herbs and chill for bagels, toast, or sandwiches.",
    href: "./recipes/vegan-tofu-cashew-cream-cheese/",
    tags: ["Vegan", "Breakfast", "Condiment", "Tofu", "Cashews", "No-Cook"],
    featured: true,
  },
  {
    title: "Cinnamon Navy Bean Pie",
    subtitle: "Banana-sweetened custard with a cinnamon oat crust",
    description:
      "This oil-free, whole-food plant-based dessert has about 8 g protein per slice and no added sugar.",
    href: "./recipes/cinnamon-navy-bean-pie/",
    tags: ["Dessert", "Vegan", "Oil-Free", "No Added Sugar", "WFPB", "Mastering Diabetes"],
    featured: true,
  },
  {
    title: "Cinnamon Sweet Potato Crunch Cereal",
    subtitle: "Crisp cinnamon-vanilla oat clusters with sweet potato and banana",
    description:
      "Five ingredients, no butter, oil, or syrup. Bake a thin sheet, break it into small clusters, and dry the centers for a crunchy six-serving breakfast batch.",
    href: "./recipes/cinnamon-sweet-potato-crunch-cereal/",
    tags: ["Breakfast", "Vegan", "Oil-Free", "No Added Sugar", "Whole Grain", "Mastering Diabetes"],
    featured: true,
  },
  {
    title: "Vegan, Oil-Free Asurasu Oka",
    subtitle: "Savory Igbo steamed corn pudding with Scotch bonnet and mushroom powder",
    description:
      "Fresh corn, onion, and dried shiitake make four tender oil-free puddings. Includes batter adjustments, 60–90-minute steaming guidance, and a black-eyed pea and greens meal pairing.",
    href: "./recipes/asurasu-oka/",
    tags: ["Side Dish", "Vegan", "Oil-Free", "Igbo", "Corn", "Mastering Diabetes"],
    featured: false,
  },
  {
    title: "Whole-Soy Curl–Oat Recovery Waffles",
    subtitle: "Cinnamon-vanilla oat waffles with ground whole soy, banana, flax, and chia",
    description:
      "A tofu-free adaptation using 80 g dry Butler Soy Curls, with a 10–15-minute batter rest, gradual liquid adjustment, and freezer/reheat notes.",
    href: "./recipes/whole-soy-curl-oat-recovery-waffles/",
    tags: ["Breakfast", "Recovery Meal", "Vegan", "Soy Curls", "Meal Prep", "Freezer-Ready"],
    featured: true,
  },
  {
    title: "Mastering Diabetes-Friendly Chickpea Tofu",
    subtitle: "Oil-free Burmese-inspired chickpea tofu with roasted red-pepper sauce",
    description:
      "Firm, sliceable chickpea tofu made from chickpea flour, lemon, and spices, with air-fryer, oven, and stovetop finishing options for meal prep.",
    href: "./recipes/oil-free-chickpea-tofu/",
    tags: ["Main Dish", "Meal Prep", "Vegan", "Oil-Free", "Gluten-Free", "Mastering Diabetes"],
    featured: true,
  },
  {
    title: "Oil-Free Red Lentil & Tofu Waffles",
    subtitle: "Savory whole-food plant-based waffles with a lentil, tofu, and flax backbone",
    description:
      "Soaked red lentils and firm tofu create a fiber- and protein-forward savory waffle, with flax for binding and a nonstick iron for oil-free cooking.",
    href: "./recipes/oil-free-red-lentil-tofu-waffles/",
    tags: ["Breakfast", "Savory", "High Fiber", "Oil-Free", "WFPB", "Mastering Diabetes", "Meal Prep"],
    featured: true,
  },
  {
    title: "WFPB Banana Tofu Waffles v2",
    subtitle: "High-protein, oil-free waffles with seltzer lift for the Mastering Diabetes protocol",
    description: "Tofu and chickpea flour do the structural work, banana does the sweetening, and seltzer goes in last for lift. Two scoops of plant protein push 12–14 g per waffle; freezes and reheats crisp.",
    href: "./recipes/banana-tofu-waffles-v2/",
    tags: ["Breakfast", "Meal Prep", "High Protein", "Oil-Free", "No Added Sugar", "Mastering Diabetes", "WFPB", "Freezer-Ready"],
    featured: true,
  },
  {
    title: "PGIS Meal Prep Pearl Onions",
    subtitle: "Oil-free batch-prep onions for glycemic stability and easy meal assembly",
    description:
      "A broth-braised pearl onion deck designed as a low-impact, 8-serving supporting recipe for repeatable meal prep and glucose-aware plate building.",
    href: "./recipes/pearl-onions-meal-prep/",
    tags: ["Meal Prep", "Side Dish", "Glycemic Stability", "Oil-Free", "Vegan"],
    featured: true,
  },
  {
    title: "Purple Sweet Potato Power Waffles",
    subtitle: "Anthocyanin-rich breakfast waffles for steady glucose and endurance fueling",
    description:
      "A purple sweet potato, oat, chickpea, and flax waffle deck designed for fiber-forward meal prep, glucose-aware fueling, and recovery support.",
    href: "./recipes/purple-sweet-potato-power-waffles/",
    tags: ["Breakfast", "Meal Prep", "High Fiber", "Glycemic Stability", "Vegan"],
    featured: true,
  },
  {
    title: "Double Tofu Stuffed Flatbreads",
    subtitle: "Savory recovery flatbreads with dual-tofu structure and portion-aware comfort",
    description:
      "A silken-tofu dough wrapped around garlic, ginger, doubanjiang, and super-firm tofu filling for a more indulgent PGIS savory main that still keeps protein central.",
    href: "./recipes/double-tofu-stuffed-flatbreads/",
    tags: ["Main Dish", "Savory Meal", "Tofu", "Higher Protein"],
    featured: true,
  },
  {
    title: "Savory Dill Chickpea Waffles",
    subtitle: "Savory high-protein waffles for clinic mornings and batch-ready recovery meals",
    description:
      "A dill-forward chickpea, soy, flax, and optional tofu waffle deck designed for savory breakfast rotation, fiber-rich satiety, and PGIS-compatible meal prep.",
    href: "./recipes/savory-dill-chickpea-waffles/",
    tags: ["Breakfast", "Meal Prep", "High Protein", "Savory"],
    featured: true,
  },
  {
    title: "High-Protein Tofu–Oat Recovery Waffles",
    subtitle: "Batch-friendly recovery waffles for steady glucose and practical fueling",
    description:
      "A tofu, oat, flax, and chia waffle deck built for meal prep, recovery support, and lower-fat glycemic stability.",
    href: "./recipes/tofu-oat-waffles/",
    tags: ["Recovery Meal", "Breakfast", "High Fiber", "Meal Prep"],
    featured: true,
  },
  {
    title: "5-Day Kale–Cabbage Power Salad",
    subtitle: "Fiber-forward meal-prep salad for metabolic stability across the week",
    description:
      "A chopped kale and cabbage salad deck with legumes and oil-free peanut vinaigrette designed for low-fat, glucose-aware repeatability.",
    href: "./recipes/kale-cabbage-salad/",
    tags: ["Salad", "Meal Prep", "Low Fat", "Glycemic Stability"],
    featured: true,
  },
  {
    title: "Red Lentil Pizza Crust",
    subtitle: "Plant-based recovery meal with spinach pesto and tomato",
    description:
      "A flourless lentil crust deck built around glycemic stability, fiber, and practical post-workout fueling.",
    href: "./recipes/red-lentil-pizza-crust/",
    tags: ["Recovery Meal", "Plant-Based", "High Fiber", "Main Dish"],
    featured: true,
  },
  {
    title: "Instant Pot Mushroom-Barley Stew",
    subtitle: "Fiber-forward recovery stew for colder days",
    description:
      "A savory barley, mushroom, sweet potato, and lima bean stew designed for controlled density and strong meal-prep utility.",
    href: "./recipes/instant-pot-mushroom-barley-stew/",
    tags: ["Stew", "Recovery Meal", "Meal Prep", "Whole Grain"],
    featured: true,
  },
  {
    title: "Citrus Jalapeno Curtido",
    subtitle: "Citrus-forward pickled slaw with minimal glycemic burden",
    description:
      "A bright daily-use condiment built to add acid, crunch, and fiber to bowls, wraps, beans, and roasted vegetables.",
    href: "./recipes/citrus-jalapeno-curtido/",
    tags: ["Condiment", "Very Low Glycemic", "Batch Prep", "Vegetable-Forward"],
    featured: false,
  },
  {
    title: "Roasted Butternut Squash Bowl",
    subtitle: "Warm whole-food bowl with quinoa, kale, and pumpkin seeds",
    description:
      "A cooler-weather bowl that balances squash and quinoa with greens, seeds, and portion-aware sweetness.",
    href: "./recipes/roasted-butternut-squash-bowl/",
    tags: ["Balanced Fuel", "Bowl", "Lunch", "Dinner"],
    featured: false,
  },
  {
    title: "Roasted Veggie Quinoa Bowl",
    subtitle: "Steady-energy bowl with chickpeas and tahini-date sauce",
    description:
      "A disciplined recovery bowl with quinoa, roasted vegetables, chickpeas, and a lightly sweet sauce layer.",
    href: "./recipes/roasted-veggie-quinoa-bowl/",
    tags: ["Steady Energy", "Bowl", "Recovery Meal", "Plant-Based"],
    featured: true,
  },
  {
    title: "Spicy Roasted Cauliflower Bites",
    subtitle: "High-volume snack or side with a flat glucose profile",
    description:
      "A crisp, oil-free cauliflower deck built for flavor, volume, and low-glycemic support before or alongside meals.",
    href: "./recipes/spicy-roasted-cauliflower-bites/",
    tags: ["Snack", "Side Dish", "Very Low Impact", "Flat Curve"],
    featured: false,
  },
  {
    title: "Sweet Black Cherry and Chocolate Smoothie",
    subtitle: "Fast fuel smoothie for breakfast or quick transitions",
    description:
      "A fruit-forward smoothie built from black cherries, cacao, banana, spinach, and flaxseed for convenience without junk.",
    href: "./recipes/sweet-black-cherry-chocolate-smoothie/",
    tags: ["Smoothie", "Breakfast", "Quick Option", "Fast Fuel"],
    featured: false,
  },

  {
    title: "Anti-Inflammatory Recovery Soup",
    subtitle: "Post-Workout Recovery: heavy training weeks when inflammation is high",
    description:
      "This potent, anti-inflammatory soup is formulated to mitigate the systemic stress and tissue micro-trauma accumulated during high-volume training weeks.",
    href: "./recipes/anti-inflammatory-recovery-soup/",
    tags: ["Post Workout Recovery", "Vegan", "Plant Based", "Anti Inflammatory"],
    featured: false,
  },

  {
    title: "High-Iron Endurance Bowl",
    subtitle: "Iron-rich training bowl to support oxygen-carrying capacity",
    description: "Non-heme iron paired with vitamin C to improve absorption, plus fiber and plant protein that hold glycemic impact at low-moderate through heavy weeks.",
    href: "./recipes/high-iron-endurance-bowl/",
    tags: ["Training Nutrition", "Vegan", "Plant Based", "High Iron"],
    featured: false,
  },

  {
    title: "Hydration and Electrolyte Drink",
    subtitle: "Whole-food electrolytes for long runs in warm weather",
    description: "Electrolytes from coconut water and citrus to replace sweat losses on long warm-weather runs, without the added sugar or dyes in commercial drinks.",
    href: "./recipes/hydration-and-electrolyte-drink/",
    tags: ["Intra Workout Hydration", "Vegan", "Plant Based", "Hydration"],
    featured: false,
  },

  {
    title: "Mid-Run Fuel",
    subtitle: "Intra-Workout Fuel: portable natural carbs for runs over 75 minutes",
    description:
      "This whole-food, easily transportable alternative to commercial gels delivers a precise blend of natural sugars for immediate intra-run energy.",
    href: "./recipes/mid-run-fuel/",
    tags: ["Intra Workout Fuel", "Vegan", "Plant Based", "Intra Run"],
    featured: false,
  },

  {
    title: "Post-Long-Run Recovery Meal",
    subtitle: "Post-Workout Recovery: within 60 min of finishing a long run",
    description:
      "This high-carbohydrate, moderate-protein meal is strategically designed to maximize the anabolic window immediately following a grueling long run.",
    href: "./recipes/post-long-run-recovery-meal/",
    tags: ["Post Workout Recovery", "Vegan", "Plant Based", "Post Run"],
    featured: false,
  },

  {
    title: "Post-Race Celebration Bowl",
    subtitle: "Post-Race Recovery: the reward meal",
    description:
      "This nutrient-dense, satisfying bowl is the ultimate reward meal following the completion of your half marathon.",
    href: "./recipes/post-race-celebration-bowl/",
    tags: ["Post Race Recovery", "Vegan", "Plant Based", "Post Race"],
    featured: false,
  },

  {
    title: "Pre-Long-Run Breakfast",
    subtitle: "Pre-Workout Fuel: 2-3 hours before a 10+ mile run",
    description:
      "This easily digestible pre-run meal is designed to top off liver and muscle glycogen stores without burdening the digestive tract.",
    href: "./recipes/pre-long-run-breakfast/",
    tags: ["Pre Workout Fuel", "Vegan", "Plant Based", "Pre Run"],
    featured: false,
  },

  {
    title: "Race-Morning Breakfast",
    subtitle: "Pre-Race Fuel: 2-3 hours before the half marathon start",
    description:
      "This race-morning breakfast is the proven, reliable, and easily digestible foundation for your half marathon effort.",
    href: "./recipes/race-morning-breakfast/",
    tags: ["Pre Race Fuel", "Vegan", "Plant Based", "Pre Race"],
    featured: false,
  },

  {
    title: "Race-Week Carb-Loading Dinner",
    subtitle: "Pre-Race Fuel: 3 days before race",
    description:
      "This carbohydrate-dense dinner is specifically formulated for the critical carb-loading phase 72 hours prior to the half marathon.",
    href: "./recipes/race-week-carb-loading-dinner/",
    tags: ["Pre Race Fuel", "Vegan", "Plant Based", "Carb Loading"],
    featured: false,
  },

  {
    title: "Balsamic Brussels Sprouts and Freekeh Bowl",
    subtitle: "Roasted Brussels sprouts and chewy freekeh with a balsamic reduction",
    description: "Oil-free roasted Brussels sprouts over cracked freekeh with a tangy balsamic reduction — a fiber-dense bowl with a low-moderate glycemic impact.",
    href: "./recipes/balsamic-brussels-sprouts-and-freekeh-bowl/",
    tags: ["Main Dish", "Bowl", "Vegan", "Plant Based"],
    featured: false,
  },

  {
    title: "Black Bean and Sweet Potato Enchilada Skillet",
    subtitle: "One-pan Mexican-inspired skillet with black beans and sweet potato",
    description: "Black beans, diced sweet potato, and a smoky oil-free enchilada sauce in one pan — fiber-rich, low-moderate glycemic, and built for training weeks.",
    href: "./recipes/black-bean-and-sweet-potato-enchilada-skillet/",
    tags: ["Main Dish", "Vegan", "Plant Based", "Anti Inflammatory"],
    featured: false,
  },

  {
    title: "Broccoli Slaw and Edamame Endurance Salad",
    subtitle: "Crunchy slaw with edamame and an oil-free ginger-miso dressing",
    description: "Shredded broccoli stems, carrot, and shelled edamame in a tangy oil-free ginger-miso dressing — high volume, very low glycemic, made to hold for days.",
    href: "./recipes/broccoli-slaw-and-edamame-endurance-salad/",
    tags: ["Salad", "Meal Prep", "Vegan", "Plant Based"],
    featured: false,
  },

  {
    title: "Ginger-Turmeric Healing Kraut",
    subtitle: "Wild-fermented cabbage with fresh ginger and turmeric",
    description: "Wild-fermented cabbage with fresh ginger and turmeric — a very low glycemic daily condiment for gut health, digestion, and nutrient absorption.",
    href: "./recipes/ginger-turmeric-healing-kraut/",
    tags: ["Condiment", "Vegan", "Plant Based", "Anti Inflammatory"],
    featured: false,
  },

  {
    title: "Matcha Mango Recovery Smoothie",
    subtitle: "Matcha, mango, and hemp seed smoothie for pre- or post-training",
    description: "Ceremonial matcha, frozen mango, spinach, and hemp seeds for a steady low-moderate glycemic blend of protein and antioxidants around training.",
    href: "./recipes/matcha-mango-recovery-smoothie/",
    tags: ["Smoothie", "Breakfast", "Vegan", "Plant Based"],
    featured: false,
  },

  {
    title: "Miso-Glazed Eggplant and Sorghum Bowl",
    subtitle: "Umami-rich roasted eggplant over chewy sorghum",
    description: "Oil-free roasted eggplant over chewy sorghum with an edamame-spinach base — deep umami at a low-moderate glycemic impact, a savory break from squash.",
    href: "./recipes/miso-glazed-eggplant-and-sorghum-bowl/",
    tags: ["Main Dish", "Bowl", "Vegan", "Plant Based"],
    featured: false,
  },

  {
    title: "Savory Chickpea Scramble Recovery Bowl",
    subtitle: "Chickpea and quinoa scramble for post-endurance repair",
    description: "Mashed chickpeas and quinoa in place of tofu and oats, delivering amino acids and complex carbs for muscle repair without spiking glucose.",
    href: "./recipes/savory-chickpea-scramble-recovery-bowl/",
    tags: ["Breakfast", "Recovery Meal", "Vegan", "Plant Based"],
    featured: false,
  },

  {
    title: "Smoky Mustard Roasted Radishes",
    subtitle: "Roasted radishes in a Dijon and smoked paprika glaze",
    description: "Oil-free roasting turns radishes mellow and almost potato-like; a Dijon and smoked paprika glaze makes them a very low glycemic snack or side.",
    href: "./recipes/smoky-mustard-roasted-radishes/",
    tags: ["Snack", "Side Dish", "Vegan", "Plant Based"],
    featured: false,
  },

  {
    title: "Smoky Split Pea and Farro Soup",
    subtitle: "Smoky split pea and farro soup for post-training recovery",
    description: "Green split peas and pearled farro in a deep smoky broth — complex carbs and amino acids for post-training recovery at a moderate glycemic impact.",
    href: "./recipes/smoky-split-pea-and-farro-soup/",
    tags: ["Stew", "Recovery Meal", "Vegan", "Plant Based"],
    featured: false,
  },
  {
    title: "Cocoa Chickpea Protein Power Bar",
    subtitle: "Portable lower-fat bar for training days and quick recovery",
    description:
      "A chickpea, oat, cocoa, and date deck built for steadier glucose, practical portability, and controlled pre- or post-workout support.",
    href: "./recipes/cocoa-chickpea-protein-power-bar/",
    tags: ["Portable Fuel", "Snack", "Lower Fat", "Workout Support"],
    featured: false,
  },

  {
    title: "Vegan Oil-Free Black Bean Protein Bars",
    subtitle: "Dense meal-prep bars for clinic days and endurance blocks",
    description:
      "A black bean, oat, date, and chia bar deck designed for portable satiety, batch prep, and slower energy release than commercial bars.",
    href: "./recipes/black-bean-protein-bars/",
    tags: ["Portable Fuel", "Meal Prep", "Recovery Snack", "High Fiber"],
    featured: false,
  },
  {
    title: "High-Protein Cocoa Chickpea Waffles",
    subtitle: "Chocolate-forward batch waffles for steadier breakfast fuel and recovery",
    description:
      "A chickpea, tofu, oat, and cocoa waffle deck built for meal prep, fiber-forward satiety, and a more glucose-aware alternative to conventional waffles.",
    href: "./recipes/high-protein-cocoa-chickpea-waffles/",
    tags: ["Breakfast", "Meal Prep", "High Protein", "High Fiber"],
    featured: false,
  },
  {
    title: "Golden Carrot Recovery Waffles",
    subtitle: "Naturally sweet, fiber-forward waffles for steady glucose and batch-ready fueling",
    description:
      "A carrot, oat, chickpea, and flax waffle deck built for meal prep, glycemic stability, and anti-inflammatory recovery support — sweetened only with date paste.",
    href: "./recipes/golden-carrot-recovery-waffles/",
    tags: ["Breakfast", "Recovery Meal", "Meal Prep", "High Fiber", "Glycemic Stability"],
    featured: true,
  },
];

const recipeGrid = document.querySelector("#recipe-grid");
const featuredGrid = document.querySelector("#featured-grid");
const tagSummary = document.querySelector("#tag-summary");
const searchForm = document.querySelector(".search-panel");
const searchInput = document.querySelector("#recipe-search");
const emptyState = document.querySelector("#empty-state");
const resultsMeta = document.querySelector("#results-meta");
const recipeCount = document.querySelector("#recipe-count");
const featuredCount = document.querySelector("#featured-count");
const lastUpdated = document.querySelector("#last-updated");

function normalize(value) {
  return String(value).toLowerCase().trim();
}

function getSearchQueryFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get("recipe-search") ?? "";
}

function syncSearchQueryToUrl(query) {
  const params = new URLSearchParams(window.location.search);
  const normalizedQuery = query.trim();

  if (normalizedQuery) {
    params.set("recipe-search", normalizedQuery);
  } else {
    params.delete("recipe-search");
  }

  const queryString = params.toString();
  const nextUrl = `${window.location.pathname}${
    queryString ? `?${queryString}` : ""
  }${window.location.hash}`;

  window.history.replaceState({}, "", nextUrl);
}

function recipeMatches(recipe, query) {
  if (!query) {
    return true;
  }

  const haystack = [
    recipe.title,
    recipe.subtitle,
    recipe.description,
    ...recipe.tags,
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(query);
}

function createTagList(tags) {
  const tagList = document.createElement("div");
  tagList.className = "tag-list";

  tags.forEach((tag) => {
    const pill = document.createElement("span");
    pill.className = "tag-pill";
    pill.textContent = tag;
    tagList.appendChild(pill);
  });

  return tagList;
}

function createRecipeCard(recipe, featured = false) {
  const article = document.createElement("a");
  article.className = featured ? "featured-card" : "recipe-card";
  article.href = recipe.href;
  const slug = recipe.href.split("/").filter(Boolean).pop();
  const title = recipe.title.replace(/^Mastering-Diabetes-Friendly /, "");
  const covers = {
    "beyond-the-salad": ["post-race-celebration-bowl", "instant-pot-mushroom-barley-stew", "high-iron-endurance-bowl"],
    "beyond-the-salad-week-2": ["smoky-split-pea-and-farro-soup", "spicy-roasted-cauliflower-bites", "anti-inflammatory-recovery-soup"],
  };
  const images = (covers[slug] ?? [slug]).map(name =>
    `<img loading="lazy" alt="" src="./assets/images/dishes/${name}.webp" />`
  ).join("");
  article.innerHTML = `
    <div class="cover">${images}</div>
    <div class="card-copy">
      <span class="eyebrow">${recipe.tags[0]}</span>
      <h3>${title}</h3>
      <p>${recipe.subtitle}</p>
    </div>
    <div class="card-footer">${recipe.mealPlan ? "View meal plan" : "Open slideshow"} <span aria-hidden="true">→</span></div>
  `;

  // Recipes added before their artwork is ready still have a working card.
  article.querySelectorAll("img").forEach(photo => {
    photo.addEventListener("error", () => photo.remove());
  });
  if (!featured) {
    article.querySelector(".card-copy").append(createTagList(recipe.tags));
  }
  return article;
}

function renderFeatured() {
  if (!featuredGrid) return;

  const featuredRecipes = recipes.filter((recipe) => recipe.featured);
  featuredGrid.replaceChildren(...featuredRecipes.map(recipe => createRecipeCard(recipe, true)));

  const [previous, next] = document.querySelectorAll("#featured button");
  function updateControls() {
    previous.disabled = featuredGrid.scrollLeft <= 1;
    next.disabled = featuredGrid.scrollLeft + featuredGrid.clientWidth >= featuredGrid.scrollWidth - 1;
  }
  previous.addEventListener("click", () => featuredGrid.scrollBy(-featuredGrid.clientWidth, 0));
  next.addEventListener("click", () => featuredGrid.scrollBy(featuredGrid.clientWidth, 0));
  featuredGrid.addEventListener("scroll", updateControls);
  window.addEventListener("resize", updateControls);
  updateControls();
}
function renderTagSummary() {
  if (!tagSummary) return;

  const tags = [...new Set(recipes.flatMap((recipe) => recipe.tags))].sort();

  tagSummary.replaceChildren(
    ...tags.map((tag) => {
      const pill = document.createElement("span");
      pill.className = "summary-pill";
      pill.textContent = tag;
      return pill;
    })
  );
}

function renderRecipeGrid(query = "") {
  if (!recipeGrid) return;

  const normalizedQuery = normalize(query);
  const filteredRecipes = recipes.filter((recipe) =>
    recipeMatches(recipe, normalizedQuery)
  );

  recipeGrid.replaceChildren(...filteredRecipes.map(recipe => createRecipeCard(recipe)));

  if (emptyState) {
    emptyState.hidden = filteredRecipes.length > 0;
  }

  if (resultsMeta) {
    resultsMeta.textContent = normalizedQuery
      ? `${filteredRecipes.length} of ${recipes.length} recipes shown`
      : `${recipes.length} recipes available`;
  }
}

function updateSummary() {
  if (recipeCount) {
    recipeCount.textContent = String(recipes.length);
  }

  if (featuredCount) {
    featuredCount.textContent = String(
      recipes.filter((recipe) => recipe.featured).length
    );
  }

  if (lastUpdated) {
    const formattedDate = new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date(`${siteMetadata.libraryUpdated}T00:00:00`));

    lastUpdated.textContent = formattedDate;
  }
}

function initSearch() {
  if (!searchInput) return;

  const initialQuery = getSearchQueryFromUrl();
  if (initialQuery) {
    searchInput.value = initialQuery;
    renderRecipeGrid(initialQuery);
  }

  if (searchForm) {
    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const query = searchInput.value;
      syncSearchQueryToUrl(query);
      renderRecipeGrid(query);
    });
  }

  searchInput.addEventListener("input", (event) => {
    const query = event.target.value;
    syncSearchQueryToUrl(query);
    renderRecipeGrid(query);
  });
}

renderFeatured();
renderTagSummary();
renderRecipeGrid();
updateSummary();
initSearch();
