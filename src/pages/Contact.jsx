import { useState } from 'react'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    setSent(true)
  }
  return (
    <section>
      <div className="wrap narrow">
        <h1 className="ptitle">Contact</h1>
        <p className="lead">Questions about an order or a gift box? Send us a note.</p>
        {sent ? (
          <div className="msg">Thanks, {form.name}. Your message was received. This is a demo, so nothing was actually sent.</div>
        ) : (
          <form onSubmit={submit} className="form">
            <label>Name<input required value={form.name} onChange={set('name')} /></label>
            <label>Email<input required type="email" value={form.email} onChange={set('email')} /></label>
            <label>Message<textarea required rows="5" value={form.message} onChange={set('message')} /></label>
            <button className="checkout" type="submit">Send message</button>
          </form>
        )}
        <div className="facts" style={{ marginTop: 36 }}>
          <div className="fact"><b>Visit</b>214 Alder Street, Portland</div>
          <div className="fact"><b>Hours</b>Tuesday to Sunday, 10am to 6pm</div>
        </div>
      </div>
    </section>
  )
}
