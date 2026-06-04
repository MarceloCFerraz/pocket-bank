// Level 2 — First Light
// Backend running, then:  node checks/level-2.mjs
// (This checks the backend's CORS door. The table in the browser is yours to eyeball.)
const BASE = process.env.BASE_URL ?? "http://localhost:3000";

const res = await fetch(`${BASE}/data`, {
  headers: { Origin: "http://localhost:5173" },
}).catch(() => null);
if (!res) fail("Could not reach the server. Is it running?  (cd backend && npm run dev)");
if (res.status !== 200) fail(`Expected status 200 from GET /data, got ${res.status}.`);

const allow = res.headers.get("access-control-allow-origin");
if (!allow) {
  fail(
    "No 'Access-Control-Allow-Origin' header on /data — the browser will block your " +
      "frontend. Add the `cors` package to your Express app.",
  );
}

console.log("✅ Level 2 complete — your API sends CORS headers; the browser can talk to it.");

function fail(msg) {
  console.error("❌ " + msg);
  process.exit(1);
}
