import { Link } from 'react-router-dom'

export default function About() {
  const facts = [
    ['3 farms', 'bought from directly, with no middlemen'],
    ['4 ingredients', 'in our dark bars: cacao, sugar, cocoa butter, nothing more'],
    ['Under 200', 'bars made per day'],
  ]
  return (
    <section>
      <div className="wrap narrow">
        <h1 className="ptitle">Our story</h1>
        <p className="lead">We buy cacao directly from three farms in Ecuador, Madagascar and Peru, and pay well above fair-trade prices.</p>
        <p>Every batch is roasted, winnowed, ground and conched in our Portland workshop. We make fewer than 200 bars a day, so what you buy was likely made this week.</p>
        <div className="facts" style={{ margin: '32px 0' }}>
          {facts.map(([a, b]) => <div className="fact" key={a}><b>{a}</b>{b}</div>)}
        </div>
        <Link className="cta" to="/shop">Shop the chocolate</Link>
      </div>
    </section>
  )
}
