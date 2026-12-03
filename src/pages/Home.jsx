import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PRODUCTS } from '../data'
import Card from '../components/Card'

export default function Home() {
  const [off, setOff] = useState([])
  const left = 12 - off.length
  const featured = PRODUCTS.filter((p) => [1, 3, 5, 7].includes(p.id))

  return (
    <>
      <div className="hero">
        <div className="wrap">
          <div>
            <h1>Chocolate made in small batches, by people who taste every one.</h1>
            <p>We roast, crack and temper single-origin cacao in our Portland workshop. Pick up a bar today or have a box shipped.</p>
            <Link className="cta" to="/shop">Shop the chocolate</Link>
          </div>
          <div>
            <div className="bar" role="group" aria-label="Chocolate bar. Select a square to snap it off.">
              {Array.from({ length: 12 }, (_, i) => (
                <button key={i} className={'sq' + (off.includes(i) ? ' off' : '')}
                  aria-label={'Snap off square ' + (i + 1)}
                  onClick={() => setOff((o) => (o.includes(i) ? o : [...o, i]))} />
              ))}
            </div>
            <p className="hint">
              {left === 0 ? 'All gone. ' : left + ' squares left. Tap one to snap it off. '}
              {off.length > 0 && <button onClick={() => setOff([])}>Fill the bar again</button>}
            </p>
          </div>
        </div>
      </div>
      <section>
        <div className="wrap">
          <h2>Favourites</h2>
          <div className="grid" style={{ marginTop: 28 }}>
            {featured.map((p) => <Card key={p.id} p={p} />)}
          </div>
          <p style={{ marginTop: 28 }}><Link className="textlink" to="/shop">See all chocolate</Link></p>
        </div>
      </section>
      <section className="about">
        <div className="wrap">
          <div>
            <h2 style={{ marginBottom: 18 }}>From bean to bar in one room</h2>
            <p>Every batch is roasted, ground and conched in our workshop, so what you buy was likely made this week.</p>
            <p><Link className="textlink" to="/about">Read our story</Link></p>
          </div>
          <div className="facts">
            <div className="fact"><b>3 farms</b>bought from directly</div>
            <div className="fact"><b>Under 200</b>bars made per day</div>
          </div>
        </div>
      </section>
    </>
  )
}
