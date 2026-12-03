import { useState, useMemo } from 'react'
import { PRODUCTS, TYPES } from '../data'
import Card from '../components/Card'

export default function Shop() {
  const [type, setType] = useState('All')
  const list = useMemo(() => PRODUCTS.filter((p) => type === 'All' || p.type === type), [type])
  return (
    <section>
      <div className="wrap">
        <h1 className="ptitle">The shop</h1>
        <div className="chips" role="group" aria-label="Filter by type">
          {TYPES.map((t) => (
            <button key={t} className="chip" aria-pressed={type === t} onClick={() => setType(t)}>{t}</button>
          ))}
        </div>
        <div className="grid">{list.map((p) => <Card key={p.id} p={p} />)}</div>
      </div>
    </section>
  )
}
