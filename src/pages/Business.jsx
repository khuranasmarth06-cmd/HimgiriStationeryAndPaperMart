import './Business.css'
const BUSINESS_AREAS = [
  {
    image: 'b1',
    title: 'Industrial & Business Supplies',
    intro: 'Supporting the recurring material needs of factories and businesses.',
    items: ['Register tapes', 'Product-label stickers', 'Printer ribbons', 'Bubble wraps', 'Other business-specific consumables'],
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

const CUSTOM_WORK = [
  ['Bulk Orders', 'We coordinate larger requirements for retailers, schools, offices and businesses.'],
  ['Customised Printing', 'We arrange customer-specific printed requirements, including shagun cards and New Year diaries.'],
  ['Sourcing & Coordination', 'If an item is not immediately available, we communicate that it needs to be arranged and share an expected timeframe.'],
]
const OTHERS_IMAGE = '/img/others.jpg'
const OTHER_PRODUCTS = ['Globes', 'Pen Stands', 'Thermocol Sheets', 'Magnetic Boards', 'Mobile Holders', 'Oil Pastels', 'All Types of Colours']

const PRODUCT_RANGE = [
  ['Stationery & Writing Supplies', 'Ball Pens, Gel Pens & Fountain Pens|Pencils & Mechanical Pencils|Erasers & Sharpeners|Markers & Permanent Markers|Highlighters & Sketch Pens|Colour Pencils & Crayons|Notebooks & Writing Pads|Registers & Diaries|Sticky Notes & Index Flags|Pen Stands & Desk Stationery'],
  ['Art, Craft & Painting Supplies', 'Oil Pastels & Wax Crayons|Water Colours & Poster Colours|Acrylic & Fabric Colours|All Types of Painting Colours|Paint Brushes & Palettes|Drawing & Sketching Materials|Thermocol Sheets|Foam Sheets & Glitter Sheets|Craft Pipes & Chenille Stems|Pastel Sheets|Jaipuri Decorative Sheets|Chart Papers & Coloured Papers|Handmade Papers|Craft Adhesives, Glue & Pastes|DIY Craft Materials'],
  ['Paper & Printing Supplies', 'A4 Paper & Copier Paper|Coloured Paper Sheets|Pastel Sheets|Jaipuri Sheets|Packing Paper|Bouquet Wrapping Paper|Gift Wrapping Sheets|Tissue Paper|Cellophane Sheets|Photo Paper|Label Sheets|Custom Printed Papers|Printing & Photocopy Supplies'],
  ['Office & Corporate Supplies', 'Attendance Registers|Stock Registers|Cash Books|Account Registers|Voucher Books|Bill Books|Receipt Books|Files & Folders|Document Bags|Office Bags|ID Card Holders|Paper Clips & Binder Clips|Staplers & Punch Machines|Calculators|Desk Organisers|Paper Trays|Office Stationery'],
  ['Custom Printing & Business Stationery', 'Custom Printed Bill Books|Custom Printed Voucher Books|Custom Printed Registers|Business Letterheads|Visiting Cards|Custom ID Cards|Office Forms & Formats|Receipt Books|Business Stationery|Customised Printing Solutions'],
  ['Computer & Mobile Accessories', 'Mouse Pads|Keyboard Sets|Computer Mouse|USB Accessories|Mobile Holders|Cell Batteries|Computer Accessories'],
  ['School & Educational Supplies', 'School Notebooks & Registers|Geometry Boxes|Exam Boards|School Bags|Educational Globes|Educational Charts|Project Materials|School Stationery Kits|Art & Drawing Supplies|Classroom Stationery'],
  ['Gift Wrapping & Decoration Supplies', 'Gift Wrapping Papers|Bouquet Papers|Gift Bags & Paper Bags|Gift Slips & Message Cards|Gift Tags|Decorative Sheets|Ribbons & Laces|Craft Pipes for Handmade Flowers|Decorative Paper|Gift Packaging Materials|Shredded Paper|Decorative Accessories'],
  ['Packaging & General Supplies', 'Packing Paper|Packaging Tapes|Adhesive Tapes|Bubble Wrap|Courier Bags|Paper Bags|Packaging Materials|Thermocol Sheets|General Utility Supplies'],
  ['Desk Accessories & Other Essentials', 'Pen Stands|Mobile Holders|Desk Organisers|Document Trays|Calculators|Batteries|Files & Document Holders|Office Accessories'],
]
const OFFERINGS = ['Wholesale & Bulk Supply', 'Retail Stationery', 'School & Institutional Supplies', 'Office & Corporate Supplies', 'Custom Printing Services', 'Gift & Craft Materials', 'Paper & Packaging Solutions']
export default function Business() {
  return (
    <>
      <section className="page-hero" style={{ backgroundImage: 'linear-gradient(90deg, rgba(24,25,27,.88), rgba(24,25,27,.35)), url(/img/shelf.jpg)' }}>
        <div className="page-hero-inner">
          <span className="eyebrow light">Our business</span>
          <h1>Supplies for the way people work, learn and create.</h1>
          <p>A diverse and evolving range serving retailers, schools, offices, factories and businesses.</p>
        </div>
      </section>
      <section className="section-pad">
        <div className="section-intro">
          <span className="eyebrow">Business areas</span>
          <h2>A broad range, shaped by real requirements.</h2>
          <div className="intro-copy">
            <p>Himgiri's business has grown beyond its original paper-trading roots. Today, we support recurring operational needs as well as stationery, institutional and creative requirements.</p>
          </div>
        </div>
        <div className="area-grid">{BUSINESS_AREAS.map((item) => (
            <article className="area-card" key={item.title}>
              <img src={`/img/${item.image}.jpg`} alt="" />
              <div className="area-card-copy">
                <h3>{item.title}</h3>
                <p>{item.intro}</p>
                <ul>{item.items.map((name) => <li key={name}>{name}</li>)}</ul>
              </div>
            </article>
          ))}</div>
      </section>
      <section className="section-pad others">
        <div className="others-photo">
          <span>Add your photo: public/img/others.jpg</span>
          <img src={OTHERS_IMAGE} alt="Other products at Himgiri" onError={(e) => { e.currentTarget.style.display = 'none' }} />
        </div>
        <div>
          <span className="eyebrow">More from us</span>
          <h2>Others</h2>
          <ul className="chips">{OTHER_PRODUCTS.map((name) => <li key={name}>{name}</li>)}</ul>
        </div>
      </section>
      <section className="section-pad product-range">
        <div className="section-intro">
          <span className="eyebrow">Wholesale &amp; retail</span>
          <h2>Complete product range</h2>
          <div className="intro-copy">
            <p>Your one-stop destination for stationery, paper, art, craft and office supplies. Open a category to see its products.</p>
          </div>
        </div>
        <div className="range-grid">
          {PRODUCT_RANGE.map(([title, items]) => (
            <details key={title}>
              <summary>{title}</summary>
              <ul>{items.split('|').map((name) => <li key={name}>{name}</li>)}</ul>
            </details>
          ))}
        </div>
        <h3>Our business offerings</h3>
        <ul className="chips">{OFFERINGS.map((name) => <li key={name}>{name}</li>)}</ul>
      </section>
      <section className="customer-band">
        <div className="section-pad">
          <div className="section-intro">
          <span className="eyebrow">Our customers</span>
          <h2>Understanding the people we serve.</h2>
        </div>
          <div className="customer-grid">{CUSTOMER_GROUPS.map(([title, text], i) => <article key={title}><span className="number">0{i + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
        </div>
      </section>
      <section className="section-pad">
        <div className="section-intro">
          <span className="eyebrow">How we support requirements</span>
          <h2>Coordination, clarity and follow-through.</h2>
          <div className="intro-copy">
            <p>Not every item can be held in stock at all times. When a requirement needs to be arranged, we believe in being transparent about the process and the expected timeframe.</p>
          </div>
        </div>
        <div className="custom-grid">{CUSTOM_WORK.map(([title, text], i) => <article key={title}><span className="number">0{i + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
      <section className="local-note"><span className="eyebrow light">Our reach</span><h2>Serving Panipat and nearby areas.</h2><p>Our work is grounded in the local market and the relationships we build with customers across the surrounding area.</p></section>
    </>
  )
}