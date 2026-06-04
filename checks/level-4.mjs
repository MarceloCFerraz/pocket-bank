// Level 4 — Evolve the Schema
// Backend running + migrations applied, then:  node checks/level-4.mjs
// Heads up: this posts a dozen small credits to your first client to test paging.
const BASE = process.env.BASE_URL ?? "http://localhost:3000";

const data = await fetch(`${BASE}/data`).then((r) => r.json()).catch(() => null);
const client = data?.clients?.[0];
if (!client) fail("No clients found — is the server up and the schema migrated?");
const id = client.id;

// make enough history to page through
for (let i = 0; i < 12; i++) {
  await fetch(`${BASE}/clients/${id}/transactions`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ amount: 1, type: "credit", description: `pg${i}` }),
  });
}

const page1 = await page(1, 5);
const page2 = await page(2, 5);

if (page1.transactions.length !== 5) fail(`limit=5 should return 5 rows, got ${page1.transactions.length}.`);
if (page2.transactions.length !== 5) fail(`page 2 should also return 5 rows, got ${page2.transactions.length}.`);

const firstIds = new Set(page1.transactions.map((t) => JSON.stringify(t)));
const overlap = page2.transactions.some((t) => firstIds.has(JSON.stringify(t)));
if (overlap) fail("Page 2 repeats rows from page 1 — check your LIMIT/OFFSET math.");

console.log("✅ Level 4 complete — migrations apply, pagination pages.");

async function page(p, limit) {
  const res = await fetch(`${BASE}/clients/${id}/transactions?page=${p}&limit=${limit}`).catch(() => null);
  if (!res || res.status !== 200) fail(`Expected 200 from the paginated transactions endpoint (page ${p}).`);
  const body = await res.json();
  if (!Array.isArray(body.transactions)) fail(`Expected { transactions: [...] }, got: ${JSON.stringify(body)}`);
  return body;
}
function fail(msg) {
  console.error("❌ " + msg);
  process.exit(1);
}
