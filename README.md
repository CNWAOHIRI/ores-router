# Ores Tech · Router

<!-- ores-discovery-v1 -->
Ores Tech · Compare LLM costs and select a model under budget and latency constraints

**Access** · Node.js module · [Agent instructions](SKILL.md) · [Ores Tech service catalog](https://github.com/CNWAOHIRI/ores-agent-pilot/blob/main/catalog.json)


Select a model using supplied price, quality, latency and budget constraints. No inference is performed.

## Local tests

Use Node.js 24 and npm.

```sh
npm ci
npm test
```

Run this example from the repository root in an ES module.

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

---
Built by **Ores Tech** · Agent Services
