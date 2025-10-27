import React from 'react'
import { useMatch } from '../context/MatchContext'
import UniversityCard from './UniversityCard'
import { CSVLink } from 'react-csv'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts'


export default function ResultsList() {
const { results, loading, error } = useMatch()


if (loading) return <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl">Loading...</div>
if (error) return <div className="p-6 bg-red-50 text-red-700 rounded-2xl">{error}</div>


return (
<div className="space-y-4">
<div className="flex items-center justify-between">
<h2 className="text-xl font-semibold">Matches ({results?.length || 0})</h2>
{results?.length > 0 && (
<CSVLink data={results} filename="matches.csv" className="text-sm underline">Export CSV</CSVLink>
)}
</div>


<div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow">
{results?.length > 0 ? (
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
{results.map((r, idx) => (
<UniversityCard key={r.university + idx} result={r} rank={idx + 1} />
))}
</div>
) : (
<p className="text-slate-500">No results yet. Fill out the form and click Find Matches.</p>
)}
</div>


{results?.length > 0 && (
<div className="bg-white dark:bg-slate-800 p-4 rounded-2xl">
<h3 className="font-semibold mb-2">Admission chance distribution</h3>
<div style={{ width: '100%', height: 220 }}>
<ResponsiveContainer>
<BarChart data={results.slice(0, 20).map(r => ({ name: r.university.slice(0,20), chance: parseFloat(r.admission_chance) }))}>
<XAxis dataKey="name" />
<YAxis />
<Tooltip />
<Bar dataKey="chance" />
</BarChart>
</ResponsiveContainer>
</div>
</div>
)}
</div>
)
}