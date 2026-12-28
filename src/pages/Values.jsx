import './Values.css'

const VALUES = [
  ['Trust', 'We believe strong business relationships begin with honest communication and are built through consistent conduct.'],
  ['Product Reliability', 'We focus on supplying dependable products that customers can use with confidence.'],
  ['Customer Service', 'We aim to understand each requirement and coordinate thoughtfully rather than making promises we cannot keep.'],
  ['Transparency', 'When an item needs to be arranged, we explain the process and provide a realistic expected timeframe.'],
  ['Competitive Value', 'Our focus is not simply to be the lowest-priced option. We aim to deliver dependable products and service while keeping pricing competitive.'],
  ['Continuous Improvement', 'We believe a strong business keeps learning, improving its operations and adapting to changing customer needs.'],
]

export default function Values() {
  return (
    <>
      <section className="page-hero" style={{ backgroundImage: 'linear-gradient(90deg, rgba(24,25,27,.88), rgba(24,25,27,.35)), url(/img/nib.jpg)' }}>
        <div className="page-hero-inner">
          <span className="eyebrow light">Our values</span>
          <h1>The way we do business matters.</h1>
          <p>The principles behind our decisions, our service and the relationships we build.</p>
        </div>
      </section>
      <section className="section-pad">
        <div className="section-intro">
          <span className="eyebrow">What guides us</span>
          <h2>Trust is earned in the details.</h2>
          <div className="intro-copy">
            <p>We believe a dependable business is built through everyday actions: the products we supply, the way we communicate and how we respond when a customer needs support.</p>
          </div>
        </div>
        <div className="values-grid">{VALUES.map(([title, text], i) => <article key={title}><span className="number">0{i + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
      <section className="split-feature values-feature">
        <div className="split-photo" />
        <div className="split-copy"><span className="eyebrow light">Our service philosophy</span><h2>Competitive pricing. Value beyond price.</h2><p>We do not believe that price should be the only reason a customer chooses a supplier. Our aim is to combine competitive pricing with dependable products, coordination and attentive service.</p><p>When something needs to be arranged, we communicate clearly instead of making an unrealistic promise.</p></div>
      </section>
    </>
  )
}
