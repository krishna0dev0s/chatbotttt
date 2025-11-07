import { useState } from 'react'
import Solution from '../components/Solution'

export default function Home() {
  const [q, setQ] = useState('')
  const [lang, setLang] = useState('javascript')
  const [loading, setLoading] = useState(false)
  const [res, setRes] = useState(null)
  const [err, setErr] = useState(null)

  async function submit(e) {
    e.preventDefault()
    setErr(null)
    setRes(null)
    if (!q.trim()) return setErr('Enter a problem number or slug')
    setLoading(true)
    try {
      const r = await fetch('/api/solve', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ query: q.trim(), language: lang })
      })
      const j = await r.json()
      if (!r.ok) throw new Error(j.error || 'Server error')
      setRes(j)
    } catch (e) {
      setErr(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-white shadow rounded-2xl p-6">
        <h1 className="text-2xl font-bold mb-4">LeetCode → Gemini Solver</h1>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Problem number or slug</label>
            <input className="w-full mt-1 p-2 border rounded" value={q} onChange={e=>setQ(e.target.value)} placeholder="e.g. 1 or two-sum" />
          </div>
          <div>
            <label className="block text-sm font-medium">Language</label>
            <select className="w-full mt-1 p-2 border rounded" value={lang} onChange={e=>setLang(e.target.value)}>
              <option value="javascript">JavaScript</option>
              <option value="python">Python</option>
              <option value="java">Java</option>
              <option value="cpp">C++</option>
            </select>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-blue-600 text-white rounded" disabled={loading}>{loading?'Thinking...':'Get solution'}</button>
            <button type="button" className="px-4 py-2 border rounded" onClick={()=>{setQ(''); setRes(null); setErr(null)}}>Reset</button>
          </div>
        </form>

        <div className="mt-6">
          {err && <div className="text-red-600">Error: {err}</div>}
          {res && <Solution data={res} />}
        </div>
      </div>
    </div>
  )
}
