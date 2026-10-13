import { Link } from 'react-router-dom'
import Icon from './Icons.jsx'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand" aria-label="Atlas Quantum home">
              <img
                className="brand-logo"
                src="/images/Atlas-Quantum-logo.webp"
                alt="Atlas Quantum"
                width="350"
                height="51"
              />
            </Link>
            <p className="footer-blurb">
              Atlas Quantum is an AI powered market research platform. We help traders worldwide
              see patterns, trends and risk more clearly. We are not a broker and we never hold
              your money.
            </p>
            <div className="footer-links-row">
              <a href="#" aria-label="LinkedIn">LinkedIn</a>
              <a href="#" aria-label="Twitter">Twitter</a>
              <a href="#" aria-label="Instagram">Instagram</a>
            </div>
          </div>

          <div className="footer-col">
            <h3 className="footer-col-title">Platform</h3>
            <ul>
              <li><Link to="/features/">Features</Link></li>
              <li><Link to="/how-it-works/">How It Works</Link></li>
              <li><Link to="/ai-trading/">What Is AI Trading</Link></li>
              <li><Link to="/register/">Register</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-col-title">Support</h3>
            <ul>
              <li><Link to="/faq/">FAQ</Link></li>
              <li><Link to="/contact/">Contact</Link></li>
              <li><Link to="/atlas-quantum-review/">Atlas Quantum Review</Link></li>
              <li><Link to="/privacy-policy/">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions/">Terms And Conditions</Link></li>
              <li><Link to="/risk-disclaimer/">Risk Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-border-line" />

        <p className="footer-risk">
          <strong style={{ color: '#000000' }}>Trading involves risk.</strong> The value of
          investments can go down as well as up, and you could lose the money you put in. Atlas
          Quantum provides informational tools only. We are not a broker, we do not hold client
          funds and we do not offer financial advice. Past performance never guarantees future
          results.
        </p>

        <div className="footer-bottom">
          <div>Copyright @ ATLAS QUANTUM</div>
          <div className="footer-bottom-links">
            <Link to="/terms-and-conditions/">T&amp;Cs</Link>
            <Link to="/privacy-policy/">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
