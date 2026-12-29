import usePageMeta from '../hooks/usePageMeta.js'
import Container from '../components/Container.jsx'
import PageHero from '../components/PageHero.jsx'
import RegisterForm from '../components/RegisterForm.jsx'

export default function Contact() {
  usePageMeta({
    title: 'Contact Atlas Quantum | Get Started Today',
    description:
      'Questions about Atlas Quantum? Our team is happy to help. Send your details and we will get back to you with the next steps. Sign up free.',
  })

  return (
    <>
      <PageHero
        crumb="Contact"
        title="Get Started With Atlas Quantum"
        lead="Questions about the platform? Enter your details below and our team will be in touch with the next steps."
      />
      <section className="cta-band">
        <Container>
          <h2>Create Your Free Account</h2>
          <p>
            Quick to set up. No payment required, and your details are only used to get your
            account ready.
          </p>
          <div style={{ maxWidth: 560, margin: '32px auto 0' }}>
            <RegisterForm />
          </div>
        </Container>
      </section>
    </>
  )
}
