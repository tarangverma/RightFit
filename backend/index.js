const express = require('express')
const axios = require('axios')
const bodyParser = require('body-parser')
const cors = require('cors')


const app = express()
app.use(cors())
app.use(bodyParser.json())


// Simple proxy + server-side matching adjustments
app.post('/api/match', async (req, res) => {
  try {
const { gmat_score, gpa } = req.body
if (typeof gmat_score !== 'number' || typeof gpa !== 'number') return res.status(400).json({ message: 'gmat_score and gpa required as numbers' })


// call the public test API
const apiResp = await axios.post('https://mba-mini-test-480449117413.us-central1.run.app/match-mba-test', { gmat_score, gpa })
let results = apiResp.data


// server-side adjustment: apply simple weighting by work_experience if provided
if (req.body.work_experience) {
results = results.map(r => {
const bonus = Math.min(5, req.body.work_experience * 0.5)
const chance = Math.max(0, parseFloat(r.admission_chance) + bonus)
return { ...r, admission_chance: chance.toFixed(1) }
})
}


// Sort descending by admission chance
results.sort((a, b) => parseFloat(b.admission_chance) - parseFloat(a.admission_chance))


res.json(results)
} catch (err) {
console.error(err?.response?.data || err.message)
res.status(500).json({ message: 'Failed to fetch matches' })
}
})


app.listen(process.env.PORT || 4000, () => console.log('Backend listening on 4000'))