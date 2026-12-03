import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../CartContext'
import { money } from '../data'

export default function Cart() {
  const { items, total, change, clear } = useCart()
  const [done, setDone] = useState(false)
  const place = () => {
    clear()
    setDone(true)
  }
  return (
    <section>
      <div className="wrap narrow">
        <h1 className="ptitle">Your cart</h1>
        {done && <div className="msg">Order placed. We’ll email you when it ships. This is a demo, so nothing was charged.</div>}
        {items.length === 0 ? (
          <p>Your cart is empty. <Link className="textlink" to="/shop">Add a bar from the shop</Link> to start.</p>
        ) : (
          <>
            {items.map((i) => (
              <div className="item" key={i.id}>
                <div>
                  <Link to={`/product/${i.id}`} className="plain"><b>{i.name}</b></Link>
                  <div className="muted">{money(i.price)} each</div>
                </div>
                <div className="qty">
                  <button onClick={() => change(i.id, -1)} aria-label={'Remove one ' + i.name}>−</button>
                  <span>{i.q}</span>
                  <button onClick={() => change(i.id, 1)} aria-label={'Add one ' + i.name}>+</button>
                </div>
              </div>
            ))}
            <div className="total"><span>Total</span><span>{money(total)}</span></div>
            <button className="checkout" onClick={place}>Place order</button>
          </>
        )}
      </div>
    </section>
  )
}
