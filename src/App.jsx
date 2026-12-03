import { useEffect } from 'react'
import { Routes, Route, Outlet, NavLink, Link, useLocation } from 'react-router-dom'
import { useCart } from './CartContext'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Product from './pages/Product'
import About from './pages/About'
import Contact from './pages/Contact'
import Cart from './pages/Cart'
import NotFound from './pages/NotFound'

function Layout() {
  const { count } = useCart()
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <header>
        <div className="wrap">
          <Link to="/" className="brand">Maison Cacao</Link>
          <nav>
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/shop">Shop</NavLink>
            <NavLink to="/about">Our story</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <Link to="/cart" className="cartbtn">Cart ({count})</Link>
          </nav>
        </div>
      </header>
      <main><Outlet /></main>
      <footer>
        <div className="wrap">
          <div><b>Workshop and shop</b><br />214 Alder Street, Portland</div>
          <div>Open Tuesday to Sunday, 10am to 6pm</div>
          <div>© 2026 Maison Cacao</div>
        </div>
      </footer>
    </>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
