import fs from "node:fs";

// Keep navigation outside the slides so it remains available throughout a deck.
export function addRecipeNavigation(filePath) {
  let html = fs.readFileSync(filePath, "utf8");
  if (html.includes('class="recipe-home-link"')) return;
  if (!html.includes("</head>") || !/<body\b[^>]*>/i.test(html)) {
    throw new Error(`Missing HTML head or body in ${filePath}`);
  }
  html = html.replace("</head>", '<link rel="stylesheet" href="../../assets/css/recipe-navigation.css">\n</head>');
  html = html.replace(/<body\b[^>]*>/i, '$&\n<a class="recipe-home-link" href="../../"><span aria-hidden="true">&larr;</span> Back to home</a>\n');
  fs.writeFileSync(filePath, html, "utf8");
}
