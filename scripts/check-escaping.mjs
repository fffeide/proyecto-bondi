import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const js = readFileSync("public/app.js", "utf8");
const raw = /\+\s*(STOP\.(name|ref|id)|u\.name|stop\.name|user\.name)\s*\+/;
assert.doesNotMatch(js, raw, "Los datos de parada o cuenta no deben concatenarse crudos en HTML; usar safeText().");
assert.match(js, /function safeText\(/, "Debe existir el helper de escape.");
assert.match(js, /css\.integrity\s*=/, "El CSS de Leaflet debe cargarse con SRI.");
assert.match(js, /script\.integrity\s*=/, "El JS de Leaflet debe cargarse con SRI.");
console.log("Escape de datos externos y SRI de Leaflet: OK.");
