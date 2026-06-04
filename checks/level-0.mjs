// Level 0 — Boot Up
// Start your server first (cd backend && npm run dev), then:  node checks/level-0.mjs
const BASE = process.env.BASE_URL ?? "http://localhost:3000";

const res = await fetch(`${BASE}/health`).catch(() => null);
if (!res) fail("Could not reach the server. Is it running?  (cd backend && npm run dev)");
if (res.status !== 200) fail(`Expected status 200 from GET /health, got ${res.status}.`);

const body = await res.json().catch(() => null);
if (!body || body.status !== "ok") {
  fail(`Expected body { "status": "ok" } from /health, got: ${JSON.stringify(body)}`);
}

console.log("✅ Level 0 complete — /health is alive and well. Commit it and move on!");

function fail(msg) {
  console.error("❌ " + msg);
  process.exit(1);
}
