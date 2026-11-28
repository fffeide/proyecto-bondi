import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
for (const file of ["public/index.html","public/styles.css","public/app.js","src/index.js"]) {
  assert.ok(existsSync(file), "Missing required file: " + file);
}
const html = readFileSync("public/index.html","utf8");
const css = readFileSync("public/styles.css","utf8");
const app = readFileSync("public/app.js","utf8");
const worker = readFileSync("src/index.js","utf8");
assert.match(html, /href="styles\\.css"/);
assert.match(html, /src="app\\.js"/);
assert.doesNotMatch(html + css, /fonts\\.googleapis\\.com|fonts\\.gstatic\\.com/);
assert.match(app, /getCurrentPosition/);
assert.match(app, /haversine/);
assert.doesNotMatch(app, /VM-0001|POLO10|ROSA2X1|DEMO10|Math\\.random|setInterval/);
assert.doesNotMatch(app, /signInWithOAuth|sendmail|Código verificado|Sesión iniciada/);
assert.match(worker, /catalog_not_published/);
assert.match(worker, /geolocation=\\(self\\)/);
console.log("Frontend smoke checks passed.");
