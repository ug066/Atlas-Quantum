import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta.js'
import Container from '../components/Container.jsx'
import PageHero from '../components/PageHero.jsx'
import RegisterForm from '../components/RegisterForm.jsx'
import Checklist from '../components/Checklist.jsx'
import Callout from '../components/Callout.jsx'

export default function Register() {
  usePageMeta({
    title: 'Register | Atlas Quantum',
    description:
      'Create your Atlas Quantum account. Enter your details to get started with AI powered market analysis and research tools. Join free today.',
  })

  return (
    <>
      <PageHero
        crumb="Register"
        title="Create Your Atlas Quantum Account"
        lead="Enter your details below to get started with the Atlas Quantum platform. Our team will be in touch with the next steps."
      />
      <section className="section">
        <Container>
          <div className="register-grid">
            <div>
              <h2 style={{ fontSize: '1.7rem', marginBottom: 14 }}>Start Your Research Journey</h2>
              <p style={{ color: 'var(--muted)', marginBottom: 22 }}>
                Registration is quick and gives you access to AI assisted tools for market
                analysis, pattern recognition and trend insights.
              </p>
              <Checklist
                items={[
                  'No payment required to register',
                  'Your details are used only to set up your account',
                  'Plain language tools built for traders worldwide',
                ]}
              />
              <div style={{ marginTop: 28 }}>
                <Callout variant="caution">
                  <p>
                    <strong>Trading involves risk.</strong> The value of investments can go down
                    as well as up, and you could lose the money you put in. Read our{' '}
                    <Link to="/risk-disclaimer/">Risk Disclaimer</Link> before you start.
                  </p>
                </Callout>
              </div>
            </div>
            <RegisterForm />
          </div>
        </Container>
      </section>
    </>
  )
}
