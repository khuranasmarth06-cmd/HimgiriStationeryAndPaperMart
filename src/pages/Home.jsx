import { Link } from 'react-router-dom'
import './Home.css'
const WHATSAPP_NUMBER = '918571908390'
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello Himgiri, I have an enquiry.')}`

const BUSINESS_AREAS = [
  {
    image: 'b1',
    title: 'Industrial & Business Supplies',
    intro: 'Supporting the recurring material needs of factories and businesses.',
    items: ['Registers ', 'Tapes', 'Product-label stickers', 'Printer ribbons', 'Bubble wraps', 'Other business-specific consumables'],
  },
  {
    image: 'b2',
    title: 'Paper & Stationery',
    intro: 'Building on Himgiri’s roots in paper trading while serving a broader range of stationery requirements.',
    items: ['Paper and paper-related products', 'Everyday stationery requirements', 'Registers and related supplies'],
  },
  {
    image: 'b3',
    title: 'Retail & Creative Stationery',
    intro: 'A growing range for retailers and customers looking for useful, creative and distinctive stationery.',
    items: ['Fancy and cute stationery', 'Art and craft supplies', 'Rangoli colours and creative materials'],
  },
  {
    image: 'shelf',
    title: 'School & Institutional Requirements',
    intro: 'Supplies for schools, offices and other institutional requirements.',
    items: ['Whiteboards', 'Study tables', 'Rangoli colours', 'Stationery and paper requirements'],
  },
]

const CUSTOMER_GROUPS = [
  ['Retailers', 'Wholesale supplies, seasonal requirements, shagun cards and customised printed New Year diaries.'],
  ['Schools', 'Stationery and selected educational and classroom requirements, including whiteboards and study tables.'],
  ['Factories & Businesses', 'Recurring operational supplies such as tapes, product-label stickers, printer ribbons and bubble wraps.'],
  ['Offices', 'Paper, stationery and other day-to-day workplace requirements.'],
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>A Legacy of Trust.<br /><em>A Future of Growth.</em></h1>
          <p>Himgiri brings together paper, stationery and business supplies with a focus on dependable products, thoughtful service and transparent relationships.</p>
          <div className="hero-actions">
            <a className="btn" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Contact Us <span>→</span></a>
            <Link className="btn secondary" to="/business">Explore Our Business <span>→</span></Link>
          </div>
        </div>
        <div className="hero-image" role="img" aria-label="Stationery and business supplies" />
        <div className="hero-caption"><span>HIMGIRI</span><span>Trust in every relationship.</span></div>
      </section>

      <section className="heritage-strip">
        <div><strong>1989</strong><span>Our journey began</span></div>
        <p>Rooted in family values. Evolving with the needs of the people and businesses we serve.</p>
        <Link to="/about" className="text-link">Our story <span>→</span></Link>
      </section>

      <section className="section-pad">
        <div className="section-intro">
          <span className="eyebrow">What we do</span>
          <h2>More than one kind of supply.</h2>
          <div className="intro-copy">
            <p>From ongoing business requirements to school and retail needs, Himgiri brings a range of supplies together under one roof.</p>
          </div>
        </div>
        <div className="area-grid home-areas">
          {BUSINESS_AREAS.map((item) => (
            <article className="area-card" key={item.title}>
              <img src={`/img/${item.image}.jpg`} alt="" />
              <div className="area-card-copy">
                <h3>{item.title}</h3>
                <p>{item.intro}</p>
                <ul>{item.items.map((name) => <li key={name}>{name}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
        <div className="center-action"><Link to="/business" className="btn secondary">Explore our business areas <span>→</span></Link></div>
      </section>

      <section className="split-feature">
        <div className="split-photo" />
        <div className="split-copy">
          <span className="eyebrow light">How we work</span>
          <h2>Service that starts with listening.</h2>
          <p>Every requirement is different. If an item is not immediately available, we coordinate to arrange it and communicate the expected timeframe clearly.</p>
          <p>We believe customers deserve honest updates, dependable products and competitive pricing—not promises that cannot be kept.</p>
          <Link to="/values" className="light-link">What guides us <span>→</span></Link>
        </div>
      </section>

      <section className="section-pad customer-section">
        <div className="section-intro">
          <span className="eyebrow">Who we serve</span>
          <h2>Different needs. One dependable relationship.</h2>
          <div className="intro-copy">
            <p>We work with customers across a range of settings, understanding that each has its own requirements and timelines.</p>
          </div>
        </div>
        <div className="customer-grid">
          {CUSTOMER_GROUPS.map(([title, text], i) => (
            <article key={title}>
              <span className="number">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="closing-band">
        <span className="eyebrow light">Looking ahead</span>
        <h2>Honouring where we began.<br /><em>Improving how we move forward.</em></h2>
        <p>Our focus is to strengthen the way we work, build better systems and create room for thoughtful growth in distribution and retail.</p>
        <Link to="/vision" className="light-link">Our vision for the future <span>→</span></Link>
      </section>
    </>
  )
}