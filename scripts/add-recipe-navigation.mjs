import fs from "node:fs";
import { addRecipeNavigation } from "./recipe-navigation.mjs";

const recipesRoot = new URL("../recipes/", import.meta.url);
for (const entry of fs.readdirSync(recipesRoot, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const file = new URL(`${entry.name}/index.html`, recipesRoot);
  if (fs.existsSync(file)) addRecipeNavigation(file);
}
