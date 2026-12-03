import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section>
      <div className="wrap narrow">
        <h1 className="ptitle">Page not found</h1>
        <p>This page doesn’t exist. <Link className="textlink" to="/">Go to the home page</Link> or <Link className="textlink" to="/shop">browse the shop</Link>.</p>
      </div>
    </section>
  )
}
