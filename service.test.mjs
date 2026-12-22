import test from 'node:test'
import assert from 'node:assert/strict'
import {router} from './router/index.mjs'
test("price and latency",async()=>{
  assert.ok((r=>r.selected.id==='fast'&&r.selected.costMicros===600)(await router({"task":"read","inputTokens":1000,"outputTokens":100,"budgetMicros":800,"minQuality":85,"candidates":[{"tasks":["read"],"inputPerMillion":500000,"outputPerMillion":1000000,"quality":90,"latencyMs":200,"context":4096,"id":"slow"},{"tasks":["read"],"inputPerMillion":500000,"outputPerMillion":1000000,"quality":90,"latencyMs":100,"context":4096,"id":"fast"},{"tasks":["read"],"inputPerMillion":0,"outputPerMillion":1000000,"quality":70,"latencyMs":100,"context":4096,"id":"cheap"}]})))
})
test("budget",async()=>{
  assert.ok((r=>r.selected===null)(await router({"task":"read","inputTokens":1000,"outputTokens":100,"budgetMicros":599,"minQuality":85,"candidates":[{"tasks":["read"],"inputPerMillion":500000,"outputPerMillion":1000000,"quality":90,"latencyMs":200,"context":4096,"id":"slow"},{"tasks":["read"],"inputPerMillion":500000,"outputPerMillion":1000000,"quality":90,"latencyMs":100,"context":4096,"id":"fast"},{"tasks":["read"],"inputPerMillion":0,"outputPerMillion":1000000,"quality":70,"latencyMs":100,"context":4096,"id":"cheap"}]})))
})
test("context",async()=>{
  assert.ok((r=>r.selected===null)(await router({"task":"read","inputTokens":4100,"outputTokens":100,"budgetMicros":10000,"minQuality":85,"candidates":[{"tasks":["read"],"inputPerMillion":500000,"outputPerMillion":1000000,"quality":90,"latencyMs":200,"context":4096,"id":"slow"},{"tasks":["read"],"inputPerMillion":500000,"outputPerMillion":1000000,"quality":90,"latencyMs":100,"context":4096,"id":"fast"},{"tasks":["read"],"inputPerMillion":0,"outputPerMillion":1000000,"quality":70,"latencyMs":100,"context":4096,"id":"cheap"}]})))
})
