import './About.css'

const JOURNEY = [
  {
    year: '1989',
    title: 'The beginning',
    text: 'Uttam Chand Bajaj established Himgiri, beginning with trading in paper and gata.',
  },
  {
    year: 'The next generation',
    title: 'Expanding the business',
    text: 'Sahil Bajaj expanded Himgiri into stationery while continuing the paper business.',
  },
  {
    year: 'Today',
    title: 'Serving evolving requirements',
    text: 'Himgiri serves retailers, schools, offices, factories and businesses across Panipat and nearby areas, with a wider mix of paper, stationery, industrial and creative supplies.',
  },
]

export default function About() {
  return (
    <>
      <section className="page-hero" style={{ backgroundImage: 'linear-gradient(90deg, rgba(24,25,27,.88), rgba(24,25,27,.35)), url(/img/about.jpg)' }}>
        <div className="page-hero-inner">
          <span className="eyebrow light">About Himgiri</span>
          <h1>A family journey, built over generations.</h1>
          <p>Our story is one of continuity, expansion and relationships that remain at the heart of the business.</p>
        </div>
      </section>
      <section className="section-pad narrow-section">
        <div className="section-intro">
          <span className="eyebrow">Our story</span>
          <h2>From paper trading to a broader business.</h2>
        </div>
        <p className="large-copy">Himgiri is a family-owned business founded by Uttam Chand Bajaj in 1989. The journey began with trading in paper and gata, creating the foundation on which the business would grow.</p>
        <p>In the next generation, Sahil Bajaj expanded the business into stationery while continuing the paper trade. Over time, Himgiri's offering evolved in response to the changing needs of retailers, schools, offices, factories and other businesses.</p>
        <p>Today, the business brings together paper and stationery with industrial and operational supplies, school requirements, fancy stationery, and art and craft materials. We continue to serve Panipat and nearby areas, with customer trust and dependable service guiding the way we work.</p>
      </section>
      <section className="journey-section">
        <div className="section-pad">
          <div className="section-intro">
          <span className="eyebrow">Our journey</span>
          <h2>Built on a foundation. Expanded with purpose.</h2>
        </div>
          <div className="timeline">{JOURNEY.map((item, i) => <article className="timeline-item" key={item.year}><div className="timeline-marker">{String(i + 1).padStart(2, '0')}</div><div><span className="timeline-year">{item.year}</span><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div>
        </div>
      </section>
      <section className="section-pad split-story">
        <div><span className="eyebrow">What stays constant</span><h2>Relationships before transactions.</h2></div>
        <div><p>Products and customer needs may change, but the importance of trust does not. We value clear communication, realistic commitments and the effort it takes to build lasting working relationships.</p><p>As a family business, we see every interaction as an opportunity to strengthen that foundation.</p></div>
      </section>
    </>
  )
}
