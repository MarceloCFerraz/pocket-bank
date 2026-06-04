// Level 7 — Ship It
// Bring the stack up with Docker (docker compose up --build), then:  node checks/level-7.mjs
// Confirms the containerized API is alive and serving real data.
const BASE = process.env.BASE_URL ?? "http://localhost:3000";

const health = await fetch(`${BASE}/health`).catch(() => null);
if (!health || health.status !== 200) {
  fail("GET /health didn't answer 200 from the container. Is `docker compose up` running and healthy?");
}

const data = await fetch(`${BASE}/data`).catch(() => null);
if (!data || data.status !== 200) {
  fail("GET /data didn't answer from the container — did migrations run against the db service?");
}
const body = await data.json();
if (!Array.isArray(body.clients)) {
  fail("The containerized API isn't returning clients — check the api↔db wiring (DB_HOST should be `db`).");
}

console.log("✅ Level 7 complete — the whole stack runs from one `docker compose up`. You shipped it. 🎉");

function fail(msg) {
  console.error("❌ " + msg);
  process.exit(1);
}
