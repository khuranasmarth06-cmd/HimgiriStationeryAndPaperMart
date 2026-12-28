import './Footer.css'

const FOOTER_NOTE = 'A family business built on trust, dependable products and customer service.'
const INSTAGRAM_ID = 'himgiri_stationery'
const EMAIL = 'himgiristationery@gmail.com'
const WHATSAPP_NUMBER = '918571908390'
const ADDRESS = '38, Palika Bazar, Old Housing Board Colony, Panipat, Haryana 132103'
const MAP_QUERY = encodeURIComponent(`Himgiri Stationery And Paper Mart, ${ADDRESS}`)
export default function Footer() {
  return (
    <footer>
      <div className="footer-brand">
        <img src="/img/logo-light.png" alt="Himgiri Stationery & Paper Mart" />
        <p>{FOOTER_NOTE}</p>
      </div>
      <div className="footer-contact">
        <strong>Contact us</strong>
        <a href={`https://www.instagram.com/${INSTAGRAM_ID}/`} target="_blank" rel="noreferrer">Instagram: @{INSTAGRAM_ID}</a>
        <a href={`mailto:${EMAIL}`}>Email: {EMAIL}</a>
        <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">WhatsApp us</a>
      </div>
      <div className="footer-map">
        <iframe title="Himgiri location on Google Maps" src={`https://www.google.com/maps?q=${MAP_QUERY}&output=embed`} loading="lazy" allowFullScreen />
        <p>
          {ADDRESS} · <a href={`https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`} target="_blank" rel="noreferrer">Get directions</a>
        </p>
      </div>
      <div className="footer-meta">
        <span>Established 1989</span>
        <span>Panipat, Haryana and nearby areas</span>
        <span>© Himgiri Stationery & Paper Mart</span>
      </div>
    </footer>
  )
}