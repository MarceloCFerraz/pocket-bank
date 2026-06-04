import express from "express";
import "dotenv/config";

const app = express();
app.use(express.json()); // lets your routes read JSON request bodies

// 👋 Welcome — your server starts here.
//
// LEVEL 0 — Boot Up:
//   Add a `GET /health` route that responds with { "status": "ok" }.
//   docs/level-0-boot-up.md walks you through it.
//
// (Add your routes between here and app.listen below. Delete this comment
//  block once you've got your first one working.)

const port = Number(process.env.PORT) || 3000;
app.listen(port, () => {
  console.log(`pocket-bank api listening on http://localhost:${port}`);
});
