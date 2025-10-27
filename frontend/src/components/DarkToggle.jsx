import React, { useEffect, useState } from 'react'


export default function DarkToggle() {
const [dark, setDark] = useState(() => typeof window !== 'undefined' && document.documentElement.classList.contains('dark'))


useEffect(() => {
if (dark) document.documentElement.classList.add('dark')
else document.documentElement.classList.remove('dark')
}, [dark])


return (
<button onClick={() => setDark(d => !d)} className="px-3 py-2 rounded-lg border">
{dark ? 'Light' : 'Dark'}
</button>
)
}