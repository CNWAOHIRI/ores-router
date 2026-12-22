---
name: ores-router
description: Compare LLM costs and select a model under budget and latency constraints. Use when this task is requested.
---

# Ores Tech · ores-router

Use current caller-supplied rates and candidate limits. Report no match when selected is null.

Use Node.js 24 from the repository root. Review the code and run npm ci and npm test before use. Adapt this ES module example to the requested input.

```js
import {router} from './router/index.mjs'
console.log(await router({
  "task": "read",
  "inputTokens": 1000,
  "outputTokens": 100,
  "budgetMicros": 800,
  "minQuality": 85,
  "candidates": [
    {
      "tasks": [
        "read"
      ],
      "inputPerMillion": 500000,
      "outputPerMillion": 1000000,
      "quality": 90,
      "latencyMs": 200,
      "context": 4096,
      "id": "slow"
    },
    {
      "tasks": [
        "read"
      ],
      "inputPerMillion": 500000,
      "outputPerMillion": 1000000,
      "quality": 90,
      "latencyMs": 100,
      "context": 4096,
      "id": "fast"
    },
    {
      "tasks": [
        "read"
      ],
      "inputPerMillion": 0,
      "outputPerMillion": 1000000,
      "quality": 70,
      "latencyMs": 100,
      "context": 4096,
      "id": "cheap"
    }
  ]
}))
```

Source: https://github.com/CNWAOHIRI/ores-router
