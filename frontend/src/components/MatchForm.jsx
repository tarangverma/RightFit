import React from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import api from '../lib/api'
import { useMatch } from '../context/MatchContext'

const schema = yup.object({
gmat_score: yup.number().min(0).max(800).required().typeError('GMAT must be a number'),
gpa: yup.number().min(0).max(4).required().typeError('GPA must be a number'),
work_experience: yup.number().min(0).max(50).required().typeError('Years must be a number'),
program: yup.string().required(),
}).required()


export default function MatchForm() {
const { register, handleSubmit, watch, formState: { errors } } = useForm({
resolver: yupResolver(schema),
mode: 'onChange'
})
const { setResults, setLoading, setError } = useMatch()


async function onSubmit(data) {
setError(null)
setLoading(true)
try {
// Call backend proxy (or remote test API directly)
const resp = await api.post('/match', data)
setResults(resp.data)
} catch (err) {
setError(err?.response?.data?.message || err.message)
setResults([])
} finally {
setLoading(false)
}
}

const gmatVal = watch('gmat_score') || ''
const gpaVal = watch('gpa') || ''


return (
<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
<div>
<label className="block text-sm font-medium">GMAT (0-800)</label>
<input type="number" {...register('gmat_score')} className="mt-1 w-full p-2 rounded-md bg-slate-100 dark:bg-slate-700" />
<p className="text-xs text-red-500">{errors.gmat_score?.message}</p>
<p className="text-xs text-slate-500">Live: {gmatVal}</p>
</div>


<div>
<label className="block text-sm font-medium">GPA (0.0-4.0)</label>
<input step="0.01" type="number" {...register('gpa')} className="mt-1 w-full p-2 rounded-md bg-slate-100 dark:bg-slate-700" />
<p className="text-xs text-red-500">{errors.gpa?.message}</p>
<p className="text-xs text-slate-500">Live: {gpaVal}</p>
</div>


<div>
<label className="block text-sm font-medium">Work experience (years)</label>
<input type="number" {...register('work_experience')} className="mt-1 w-full p-2 rounded-md bg-slate-100 dark:bg-slate-700" />
</div>


<div>
<label className="block text-sm font-medium">Target program</label>
<select {...register('program')} className="mt-1 w-full p-2 rounded-md bg-slate-100 dark:bg-slate-700">
<option value="MBA">MBA</option>
<option value="MS">MS</option>
<option value="MFin">MFin</option>
</select>
</div>


<div className="flex gap-3 items-center">
<button type="submit" className="px-4 py-2 rounded-xl bg-indigo-600 text-white">Find Matches</button>
<button type="button" onClick={() => {
// sample quick test
}} className="px-3 py-2 rounded-xl border">Try sample</button>
</div>
</form>
)
}