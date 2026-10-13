import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta.js'
import Container from '../components/Container.jsx'
import Icon from '../components/Icons.jsx'

export default function ThankYou() {
  usePageMeta({
    title: 'Thank You | Atlas Quantum',
    description:
      'Thank you for registering with Atlas Quantum. Our team will be in touch shortly with the next steps.',
  })

  return (
    <section className="section">
      <Container>
        <div className="thank-wrap">
          <span className="thank-icon">
            <Icon name="check" size={34} />
          </span>
          <h1>Thank You For Signing Up</h1>
          <p>
            Your details are on their way to our team. Keep an eye on your inbox. We will be in
            touch shortly with the next steps to access the Atlas Quantum platform.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn-dark">
              Back To Home
            </Link>
            <Link to="/faq/" className="btn btn-outline">
              Read The FAQ
            </Link>
          </div>
        </div>
      </Container>
    </section>
  )
}
