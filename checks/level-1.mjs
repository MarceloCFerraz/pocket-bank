// Level 1 — The Vault
// Server running + database seeded, then:  node checks/level-1.mjs
const BASE = process.env.BASE_URL ?? "http://localhost:3000";

const res = await fetch(`${BASE}/data`).catch(() => null);
if (!res) fail("Could not reach the server. Is it running?  (cd backend && npm run dev)");
if (res.status !== 200) fail(`Expected status 200 from GET /data, got ${res.status}.`);

const body = await res.json().catch(() => null);
if (!body || !Array.isArray(body.clients) || !Array.isArray(body.transactions)) {
  fail(`Expected { "clients": [...], "transactions": [...] }, got: ${JSON.stringify(body)}`);
}
if (body.clients.length === 0) {
  fail("No clients came back — did you create the schema and seed some rows?");
}

const client = body.clients[0];
for (const field of ["id", "name", "balance", "credit_limit"]) {
  if (!(field in client)) {
    fail(`A client is missing the "${field}" field. Got: ${JSON.stringify(client)}`);
  }
}

console.log(
  `✅ Level 1 complete — ${body.clients.length} clients and ` +
    `${body.transactions.length} transactions, straight from Postgres!`,
);

function fail(msg) {
  console.error("❌ " + msg);
  process.exit(1);
}
