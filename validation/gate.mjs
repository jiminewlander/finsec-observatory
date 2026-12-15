// Synthetic-only gate. Metadata checks are not proof of source authenticity.
export function evaluate(record, sources, asOf='2026-12-15'){
 const reasons=[];
 if(!record||typeof record!=='object')return {eligible:false,reasons:['invalid_record']};
 const {control,scope,excerpt,source,observedAt,tier,reviewer,reviewStatus,contradiction,synthetic}=record;
 if(synthetic!==true)reasons.push('real_data_blocked');
 if(!['CRYPTO','IDENTITY','APP','RESILIENCE','GOV','PQC'].includes(control))reasons.push('unknown_control');
 if(typeof scope!=='string'||!scope.trim())reasons.push('missing_scope');
 const entry=Object.hasOwn(sources,source)?sources[source]:null;
 if(!entry||typeof excerpt!=='string'||!excerpt.trim()||!entry.text.includes(excerpt))reasons.push('unsupported_excerpt');
 if(entry&&(entry.control!==control||entry.scope!==scope))reasons.push('scope_mismatch');
 const date=Date.parse(observedAt),now=Date.parse(asOf);
 if(typeof observedAt!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(observedAt)||!Number.isFinite(date)||new Date(date).toISOString().slice(0,10)!==observedAt||!Number.isFinite(now)||date>now||now-date>90*86400000)reasons.push('invalid_or_stale_date');
 if(!['E1','E2'].includes(tier)||entry?.tier!==tier)reasons.push('insufficient_independent_evidence');
 if(typeof reviewer!=='string'||!reviewer.trim()||reviewStatus!=='approved')reasons.push('review_required');
 if(contradiction!==false)reasons.push('contradiction_unresolved');
 return {eligible:reasons.length===0,reasons};
}
export function publicationGate({synthetic,eligible,approved}={}){return synthetic===true&&eligible===true&&approved===true;}
