// Ores Tech | Agent Services
function validInt(n){return Number.isSafeInteger(n)&&n>=0&&n<=1e9}
export function router({task,inputTokens,outputTokens,budgetMicros,candidates,minQuality=0,maxMs=1e9}){
  if(typeof task!=='string'||!task.trim()||![inputTokens,outputTokens,budgetMicros,minQuality,maxMs].every(validInt)||
    minQuality>100||!Array.isArray(candidates)||!candidates.length) throw Error('Invalid request')
  const seen=new Set()
  const evaluated=candidates.map(c=>{
    if(typeof c.id!=='string'||!c.id.trim()||seen.has(c.id)||!Array.isArray(c.tasks)||
       ![c.context,c.quality,c.latencyMs,c.inputPerMillion,c.outputPerMillion].every(validInt)||c.quality>100)
       throw Error('Invalid candidate')
    seen.add(c.id)
    // Prices in microdollars per million tokens. Round once, upward.
    const total=BigInt(inputTokens)*BigInt(c.inputPerMillion)+BigInt(outputTokens)*BigInt(c.outputPerMillion)
    const costMicros=Number((total+999999n)/1000000n)
    const reasons=[]
    if(!c.tasks.includes(task)) reasons.push('task')
    if(c.context<inputTokens+outputTokens) reasons.push('context')
    if(c.quality<minQuality) reasons.push('quality')
    if(c.latencyMs>maxMs) reasons.push('latency')
    if(costMicros>budgetMicros) reasons.push('budget')
    return {id:c.id,costMicros,latencyMs:c.latencyMs,reasons}
  })
  const eligible=evaluated.filter(r=>!r.reasons.length).sort((a,b)=>a.costMicros-b.costMicros||a.latencyMs-b.latencyMs)
  return {selected:eligible[0]??null,evaluated}
}
