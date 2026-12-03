import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { PRODUCTS, money } from '../data'
import { useCart } from '../CartContext'
import ProductImage from '../components/ProductImage'
import Card from '../components/Card'
import NotFound from './NotFound'

export default function Product() {
  const { id } = useParams()
  const { add } = useCart()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const p = PRODUCTS.find((x) => String(x.id) === id)
  if (!p) return <NotFound />
  const related = PRODUCTS.filter((x) => x.type === p.type && x.id !== p.id)

  const onAdd = () => {
    add(p.id, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <section>
      <div className="wrap">
        <p><Link className="textlink" to="/shop">Back to the shop</Link></p>
        <div className="detail">
          <ProductImage p={p} className="photo big" />
          <div>
            <h1 className="ptitle">{p.name}</h1>
            <p className="muted">{p.type} chocolate, {p.pct} cacao</p>
            <p className="lead">{p.notes}</p>
            <p className="price big-price">{money(p.price)}</p>
            <div className="qty buy">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Fewer">−</button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} aria-label="More">+</button>
              <button className="add" onClick={onAdd}>{added ? 'Added to cart' : 'Add to cart'}</button>
            </div>
            {added && <p style={{ marginTop: 14 }}><Link className="textlink" to="/cart">Go to cart</Link></p>}
          </div>
        </div>
        {related.length > 0 && (
          <>
            <h2 style={{ margin: '56px 0 24px' }}>More {p.type.toLowerCase()} chocolate</h2>
            <div className="grid">{related.map((r) => <Card key={r.id} p={r} />)}</div>
          </>
        )}
      </div>
    </section>
  )
}
