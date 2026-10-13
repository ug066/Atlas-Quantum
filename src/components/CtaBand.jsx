import { Link } from 'react-router-dom'
import Container from './Container.jsx'

export default function CtaBand({ title = 'Ready To Explore AI Trading?', lead, cta = 'Sign Up Now' }) {
  return (
    <section className="cta-band">
      <Container>
        <h2>{title}</h2>
        {lead && <p>{lead}</p>}
        <div style={{ marginTop: 32 }}>
          <Link to="/register/" className="btn btn-primary btn-lg">
            {cta}
          </Link>
        </div>
        <p className="cta-note">No payment required. Your details are only used to set up your account.</p>
      </Container>
    </section>
  )
}
