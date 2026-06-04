# Checks

Every level ships a small **check script** that verifies you've finished it.
They're not graded and they're not magic — each one just makes a few HTTP
requests to your running app and confirms the responses look right.

Run a check (with your server running) like this:

```bash
node checks/level-0.mjs
```

Green means move on. Red means the message tells you what's off.

> Requires Node 18+ (the checks use the built-in `fetch`).
