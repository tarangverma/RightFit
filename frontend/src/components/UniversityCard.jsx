import React from 'react'


export default function UniversityCard({ result, rank }) {
const { admission_chance, program_stats, university } = result
return (
<article className="p-4 rounded-xl border dark:border-slate-700 bg-slate-50 dark:bg-slate-900">
<div className="flex items-start justify-between">
<div>
<h4 className="text-lg font-semibold">{rank}. {university}</h4>
<p className="text-sm text-slate-500">Acceptance rate: {program_stats.acceptance_rate}% — Avg GMAT: {program_stats.avg_gmat} — Avg GPA: {program_stats.avg_gpa}</p>
</div>
<div className="text-right">
<div className="text-2xl font-bold">{admission_chance}%</div>
<div className="text-xs text-slate-500">Admission chance</div>
</div>
</div>
</article>
)
}