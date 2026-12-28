import './Vision.css'

export default function Vision() {
  return (
    <>
      <section className="page-hero" style={{ backgroundImage: 'linear-gradient(90deg, rgba(24,25,27,.88), rgba(24,25,27,.35)), url(/img/hills.jpg)' }}>
        <div className="page-hero-inner">
          <span className="eyebrow light">Our vision</span>
          <h1>Strengthening today. Preparing for tomorrow.</h1>
          <p>Respecting the foundation of the business while improving the way it works and exploring what comes next.</p>
        </div>
      </section>
      <section className="section-pad narrow-section">
        <div className="section-intro">
          <span className="eyebrow">Looking forward</span>
          <h2>Growth begins with understanding the business.</h2>
        </div>
        <p className="large-copy">As the next generation, our immediate focus is to understand Himgiri's operations deeply and make each part of the business more efficient.</p>
        <p>That means looking carefully at everyday processes, coordination, stock and purchasing, customer requirements and the systems that support the business. We believe stronger operations create a better foundation for future decisions.</p>
      </section>
      <section className="vision-pillars">
        <div className="section-pad">
          <div className="section-intro">
          <span className="eyebrow">Our priorities</span>
          <h2>A practical path to sustainable growth.</h2>
        </div>
          <div className="custom-grid">
            <article><span className="number">01</span><h3>Improve operations</h3><p>Make daily processes more organised, consistent and efficient.</p></article>
            <article><span className="number">02</span><h3>Strengthen distribution</h3><p>Understand how to improve coordination, service and the way we support business customers.</p></article>
            <article><span className="number">03</span><h3>Develop retail</h3><p>Explore better in-store presentation, including improved display counters and customer experience.</p></article>
            <article><span className="number">04</span><h3>Explore thoughtfully</h3><p>Use a stronger understanding of the business to evaluate future categories, channels and opportunities.</p></article>
          </div>
        </div>
      </section>
      <section className="closing-band"><span className="eyebrow light">The next chapter</span><h2>Preserve the values.<br /><em>Improve the way forward.</em></h2><p>Our ambition is to build on what Himgiri stands for while creating the operational strength to grow with purpose.</p></section>
    </>
  )
}
