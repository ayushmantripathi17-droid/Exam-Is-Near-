// Loads the curated reference data (case laws + definitions) from static JSON on Hosting.
// Fixing a wrong case citation is now: edit public/data/*.json, bump "version", deploy.
// No app rebuild or JS bundle change is needed, and the browser caches the files.
import { CURATED_CASELAWS } from "./reference-caselaws.js";
import { CURATED_DEFINITIONS } from "./reference-definitions.js";

let _promise = null;

async function fetchData(name) {
  const res = await fetch(`/data/${name}.json`, { cache: "default" });
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
  const json = await res.json();
  if (!json || typeof json.data !== "object") throw new Error(`${name}: bad file`);
  return json;
}

// Resolves true once both files are loaded into the shared objects (safe to call many times).
export function loadReferenceData() {
  if (!_promise) {
    _promise = Promise.all([fetchData("reference-caselaws"), fetchData("reference-definitions")])
      .then(([c, d]) => {
        Object.assign(CURATED_CASELAWS, c.data);
        Object.assign(CURATED_DEFINITIONS, d.data);
        return true;
      })
      .catch((e) => {
        console.warn("[reference-data] load failed, will retry on next use:", e.message);
        _promise = null;
        return false;
      });
  }
  return _promise;
}
