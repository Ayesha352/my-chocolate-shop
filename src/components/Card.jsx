import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../CartContext'
import { money } from '../data'
import ProductImage from './ProductImage'

export default function Card({ p }) {
  const { add } = useCart()
  const [added, setAdded] = useState(false)
  const onAdd = () => {
    add(p.id)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }
  return (
    <article className="card">
      <Link to={`/product/${p.id}`} aria-label={'View ' + p.name}>
        <ProductImage p={p} />
      </Link>
      <div className="body">
        <h3><Link to={`/product/${p.id}`} className="plain">{p.name}</Link></h3>
        <p>{p.notes}</p>
        <div className="row">
          <span className="price">{money(p.price)}</span>
          <button className="add" onClick={onAdd}>{added ? 'Added' : 'Add to cart'}</button>
        </div>
      </div>
    </article>
  )
}
