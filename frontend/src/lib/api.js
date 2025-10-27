import axios from 'axios'


const API_BASE = import.meta.env.VITE_API_BASE_URL || 'https://mba-mini-test-480449117413.us-central1.run.app'


const client = axios.create({
baseURL: API_BASE,
headers: { 'Content-Type': 'application/json' }
})


// For production you'd wrap this to map responses, errors, retries, caching, etc.
export default {
post: (path, body) => {
// If path starts with /match, we call the test endpoint expected body shape
if (path === '/match') {
// call remote test API directly
return client.post('/match-mba-test', body)
}
return client.post(path, body)
}
}