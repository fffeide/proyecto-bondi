import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
for (const file of ["public/index.html","public/styles.css","public/app.js","src/index.js"]) {
  assert.ok(existsSync(file), "Missing required file: " + file);
}
const html = readFileSync("public/index.html","utf8");
const css = readFileSync("public/styles.css","utf8");
const app = readFileSync("public/app.js","utf8");
const worker = readFileSync("src/index.js","utf8");
assert.match(html, /href="styles.css"/);
assert.match(html, /src="app.js"/);
assert.match(html, /fonts.googleapis.com/);
assert.match(app, /getCurrentPosition/);
assert.match(app, /haversine/);
assert.match(app, /var LINES=/);
assert.match(app, /function render/);
assert.match(worker, /catalog_not_published/);
assert.ok(worker.includes("geolocation=(self)"));
console.log("Frontend smoke checks passed.");
