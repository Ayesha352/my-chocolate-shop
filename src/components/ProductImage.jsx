import { useState } from 'react'

export default function ProductImage({ p, className = 'photo' }) {
  const [broken, setBroken] = useState(false)
  if (p.img && !broken) {
    return <img className={className} src={p.img} alt={p.name} onError={() => setBroken(true)} />
  }
  return (
    <div className={className + ' swatch'} style={{ background: `linear-gradient(135deg, ${p.c[0]}, ${p.c[1]})` }}>
      {p.pct} cacao
    </div>
  )
}
