---
marp: true
html: true
paginate: true
size: 16:9
title: "PGIS Black Bean & Silken Tofu Chocolate Mousse"
description: "Medjool dates sweeten this WFPB dark chocolate mousse. Black beans and silken tofu give it a creamy texture without cream, added oil or refined sugar."
style: |
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800;900&family=Inter:wght@400;500;600;700&display=swap');

  section {
    --pgis-green: #0f766e;
    --pgis-green-dark: #134e4a;
    --pgis-ink: #0f172a;
    --pgis-slate: #475569;
    --pgis-soft: #dbe4e8;
    --pgis-bg: #f8fafc;
    --pgis-accent: #84cc16;

    background:
      radial-gradient(circle at top right, rgba(15, 118, 110, 0.08), transparent 28%),
      radial-gradient(circle at bottom left, rgba(132, 204, 22, 0.08), transparent 24%),
      linear-gradient(180deg, #f8fafc 0%, #eef6f5 100%);
    color: var(--pgis-ink);
    font-family: 'Inter', sans-serif;
    font-size: 28px;
    line-height: 1.4;
    padding: 56px 72px;
  }

  section.invert {
    background:
      radial-gradient(circle at top right, rgba(20, 184, 166, 0.14), transparent 25%),
      linear-gradient(160deg, #0f172a 0%, #111827 100%);
    color: #f8fafc;
  }

  h1 {
    font-family: 'Montserrat', sans-serif;
    font-weight: 900;
    font-size: 2.4em;
    color: var(--pgis-green-dark);
    letter-spacing: -0.04em;
    line-height: 1.02;
    margin: 0 0 0.2em 0;
  }

  section.invert h1 {
    color: #f8fafc;
  }

  h2 {
    font-family: 'Montserrat', sans-serif;
    font-weight: 800;
    font-size: 1.28em;
    color: var(--pgis-green);
    letter-spacing: -0.02em;
    line-height: 1.1;
    margin: 0 0 0.8em 0;
    padding-bottom: 0.18em;
    border-bottom: 4px solid var(--pgis-green);
    display: inline-block;
  }

  h3 {
    font-family: 'Inter', sans-serif;
    font-weight: 700;
    color: var(--pgis-slate);
    text-transform: uppercase;
    font-size: 0.72em;
    letter-spacing: 0.12em;
    margin: 1.15em 0 0.4em 0;
  }

  section.invert h3 {
    color: #94a3b8;
  }

  p, li {
    font-size: 0.95em;
  }

  ul, ol {
    padding-left: 1.15em;
    margin-top: 0.3em;
  }

  li {
    margin-bottom: 0.34em;
  }

  strong {
    color: var(--pgis-green-dark);
    font-weight: 700;
  }

  section.invert strong {
    color: #99f6e4;
  }

  .eyebrow {
    font-family: 'Inter', sans-serif;
    text-transform: uppercase;
    letter-spacing: 0.16em;
    font-size: 0.58em;
    font-weight: 700;
    color: var(--pgis-accent);
    margin-bottom: 1em;
  }

  .lead {
    font-size: 1.05em;
    max-width: 70%;
    color: var(--pgis-slate);
  }

  section.invert .lead {
    color: #cbd5e1;
  }

  .card {
    background: rgba(255, 255, 255, 0.78);
    border: 1px solid rgba(148, 163, 184, 0.2);
    border-radius: 18px;
    padding: 18px 22px;
    box-shadow: 0 10px 24px rgba(15, 23, 42, 0.06);
    margin-top: 18px;
  }

  section.invert .card {
    background: rgba(255, 255, 255, 0.08);
    border-color: rgba(255, 255, 255, 0.12);
    box-shadow: none;
  }

  .tag {
    display: inline-block;
    background: linear-gradient(90deg, #0f766e 0%, #14b8a6 100%);
    color: white;
    padding: 5px 12px;
    border-radius: 999px;
    font-size: 0.46em;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    vertical-align: middle;
    margin-left: 12px;
  }

  .split-note {
    position: absolute;
    bottom: 42px;
    left: 72px;
    right: 72px;
    font-size: 0.56em;
    color: #64748b;
    display: flex;
    justify-content: space-between;
  }

  section.invert .split-note {
    color: #94a3b8;
  }

  section.title-slide h1 {
    max-width: 72%;
    font-size: 2.8em;
  }

  section.title-slide p {
    max-width: 56%;
  }
  form label { display:block; margin: 5px 0; cursor:pointer; font-size:25px; }
  form input { width:22px; height:22px; accent-color:#0f766e; margin-right:12px; }
  form label:has(:checked) { color:#64748b; text-decoration:line-through; }
  form button { font:inherit; color:white; background:#0f766e; border:none; border-radius:8px; padding:4px 18px; margin-left:24px; }
  form footer { position:static; font-size:22px; margin-top:16px; }
---

<!-- _class: invert -->

![bg right:38%](../../assets/images/dishes/black-bean-silken-tofu-chocolate-mousse.webp)

<div class="eyebrow">PGIS Recipe Series · Dessert</div>

# Black Bean & Silken Tofu Chocolate Mousse

Medjool dates sweeten this WFPB dark chocolate mousse. Black beans and silken tofu give it a creamy texture without cream, added oil or refined sugar.

**4 servings · 10 minutes prep · At least 2 hours chilling**

---

## Ingredients for four

<form onchange="this.querySelector('output').value=this.querySelectorAll('input:checked').length" onreset="this.querySelector('output').value=0">
<label><input type="checkbox">1 cup cooked black beans, rinsed and drained</label>
<label><input type="checkbox">12 oz low-fat silken tofu</label>
<label><input type="checkbox">¼ cup unsweetened cocoa powder</label>
<label><input type="checkbox">4 Medjool dates, pitted</label>
<label><input type="checkbox">1 teaspoon pure vanilla extract</label>
<label><input type="checkbox">¼ cup unsweetened almond milk</label>
<label><input type="checkbox">½ teaspoon ground cinnamon</label>
<label><input type="checkbox">1 teaspoon instant espresso powder (optional)</label>
<label><input type="checkbox">A pinch of sea salt (optional)</label>
<label><input type="checkbox">Fresh raspberries or strawberries for topping</label>
<footer><output>0</output> of 10 ingredients <button type="reset">Reset</button></footer>
</form>

---

## Blend until silky

1. Soak the dates in warm water for 10 minutes, then drain. Meanwhile, rinse the beans thoroughly to soften their earthy flavor and drain well.
2. Put the beans, tofu, cocoa, dates, vanilla, cinnamon and almond milk in a high-speed blender.
3. Blend for 2–3 minutes until completely smooth. If the mixture is too thick to blend, add a splash of almond milk.

---

![bg right:35%](raspberry.webp)

## Taste, chill and serve

1. Taste the mousse. For a deeper chocolate flavor, blend in the optional espresso powder. Add the pinch of salt if you like.
2. Divide among four small glasses or ramekins. Cover and refrigerate for at least 2 hours so the mousse thickens.
3. Top with fresh berries just before serving.

---

## Estimated nutrition

Each serving (¼ of the batch before toppings) provides about **175 calories**.

| Carbohydrate | Dietary fiber | Protein | Total fat |
| --- | --- | --- | --- |
| 30 g | 7 g | 10 g | 3 g |

The carbohydrate total includes fiber. Estimates vary with the tofu brand and the size of the dates. Even without refined sugar, the mousse can raise blood glucose after a meal.

---

## The Mastering Diabetes approach

This relatively low-fat dessert pairs fiber-rich carbohydrates with plant protein.

- **Black beans** provide complex carbohydrates, resistant starch and fiber.
- **Silken tofu** adds protein and gives the mousse its creamy texture.
- **Cocoa** supplies polyphenols, including flavanols.
- **Medjool dates** add whole-fruit sweetness and fiber.
- **Cinnamon** adds flavor without extra sugar.
- **Berries** contribute fiber, antioxidants and micronutrients.

---

## Four flavor variations

Blend your choice into the full batch before chilling.

- **Dark chocolate orange** — Add 1 teaspoon freshly grated orange zest.
- **Double chocolate mocha** — Add 1 extra tablespoon of cocoa and espresso powder to taste.
- **Mexican spiced chocolate** — Add extra cinnamon, nutmeg and a small pinch of cayenne.
- **Chocolate raspberry** — Blend in ½ cup fresh or frozen raspberries.

---

![bg right:35%](mocha.webp)

## Sunday meal prep

Double the recipe for **eight individual servings**. Divide the mousse among airtight containers. Refrigerate the portions you plan to eat within 3–4 days and freeze the rest.

Thaw frozen portions in the refrigerator. Stir before serving and add the berries at the table.

[Full recipe](https://github.com/chukwumaonyeije/pgis-recipes/blob/main/recipes/black-bean-silken-tofu-chocolate-mousse/wiki.md) · [PGIS recipe library](../../)

<small>Photos courtesy of the supplied recipe references · QFC, The Spice Way and LesBonnesRecettes.fr.</small>
