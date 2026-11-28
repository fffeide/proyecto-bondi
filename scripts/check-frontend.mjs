import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";

for (const file of ["public/index.html", "public/styles.css", "public/app.js", "src/index.js"]) {
  assert.ok(existsSync(file), "Missing required file: " + file);
}

const html = readFileSync("public/index.html", "utf8");
const css = readFileSync("public/styles.css", "utf8");
const app = readFileSync("public/app.js", "utf8");
const worker = readFileSync("src/index.js", "utf8");

assert.match(html, /<title>Bondi<\/title>/);
assert.match(html, /href="styles.css"/);
assert.match(html, /src="app.js"/);
assert.doesNotMatch(html, /fonts\.googleapis\.com|fonts\.gstatic\.com/);
assert.match(css, /--yellow:#FFC21A/);
assert.match(css, /\.search\{width:100%;min-width:0\}/);
assert.match(css, /\.search input\{width:0;min-width:0\}/);
assert.match(app, /bondi/);
assert.match(app, /\/api\/stops/);
assert.match(app, /Todavía no hay beneficios activos/);
assert.match(app, /Acceso todavía no habilitado/);
assert.doesNotMatch(app, /eta\s*:\s*210|Constitución|Plaza Italia/);
assert.doesNotMatch(app, /POLO10|ROSA2X1|DEMO10|Helados Polo|Doña Rosa/);
assert.doesNotMatch(app, /Lucía M\.|Tomás R\.|Continuar con Google|Código verificado/);
assert.doesNotMatch(app, /setInterval|Math\.random/);
assert.match(worker, /published_catalog_only/);
assert.match(worker, /SUPABASE_PUBLISHABLE_KEY/);
assert.ok(worker.includes("/rest/v1/stop"));
assert.match(worker, /geolocation=\(\)/);
assert.doesNotMatch(worker, /fonts\.googleapis\.com|fonts\.gstatic\.com/);

console.log("Bondi frontend checks passed: no mock transport, offers, ranking, auth, timers or third-party fonts.");