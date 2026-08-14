import { useEffect, useState } from 'react'

const BACKEND_URL = 'http://localhost:8000'

function App() {
  const [status, setStatus] = useState('checking...')

  useEffect(() => {
    fetch(`${BACKEND_URL}/health`)
      .then((res) => res.json())
      .then((data) => setStatus(data.status))
      .catch(() => setStatus('backend not reachable'))
  }, [])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center px-4">
      <h1 className="text-3xl font-bold mb-2">Vextracore Voice AI Agent</h1>
      <p className="text-gray-500 mb-6">Day 1 scaffold — mic input and voice pipeline come later.</p>
      <div className="px-4 py-2 rounded-full bg-white shadow text-sm">
        Backend status: <span className="font-mono">{status}</span>
      </div>
    </div>
  )
}

export default App
