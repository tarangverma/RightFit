import React, { createContext, useContext, useState } from 'react'


const MatchContext = createContext()


export function MatchProvider({ children }) {
const [results, setResults] = useState([])
const [loading, setLoading] = useState(false)
const [error, setError] = useState(null)


return (
<MatchContext.Provider value={{ results, setResults, loading, setLoading, error, setError }}>
{children}
</MatchContext.Provider>
)
}
