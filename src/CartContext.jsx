import { createContext, useContext, useState } from 'react'
import { PRODUCTS } from './data'

const Ctx = createContext(null)
export const useCart = () => useContext(Ctx)

export function CartProvider({ children }) {
  const [cart, setCart] = useState({})
  const add = (id, n = 1) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + n }))
  const change = (id, d) =>
    setCart((c) => {
      const q = (c[id] || 0) + d
      const x = { ...c }
      if (q <= 0) delete x[id]
      else x[id] = q
      return x
    })
  const clear = () => setCart({})
  const items = PRODUCTS.filter((p) => cart[p.id]).map((p) => ({ ...p, q: cart[p.id] }))
  const count = items.reduce((s, i) => s + i.q, 0)
  const total = items.reduce((s, i) => s + i.q * i.price, 0)
  return <Ctx.Provider value={{ items, count, total, add, change, clear }}>{children}</Ctx.Provider>
}
