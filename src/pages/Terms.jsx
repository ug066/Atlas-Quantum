import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta.js'
import Container from '../components/Container.jsx'
import PageHero from '../components/PageHero.jsx'

export default function Terms() {
  usePageMeta({
    title: 'Terms And Conditions | Atlas Quantum',
    description:
      'Read the Atlas Quantum terms and conditions. Understand how the website may be used, your responsibilities, and the limits of the information we provide.',
  })

  return (
    <>
      <PageHero
        crumb="Terms And Conditions"
        title="Terms And Conditions"
        lead="These terms explain how you may use the Atlas Quantum website and the limits of what we provide."
      />
      <section className="section">
        <Container>
          <div className="legal">
            <h2>Acceptance Of Terms</h2>
            <p>
              By using this website, you agree to these terms. If you do not agree with them,
              please do not use the site.
            </p>

            <h2>Use Of The Website</h2>
            <p>You agree to use this website only for lawful purposes and in a way that does not:</p>
            <ul>
              <li>Break any law or regulation in your country</li>
              <li>Try to damage or disrupt the website</li>
              <li>Attempt to access parts of the site you are not authorised to use</li>
              <li>Misuse the registration or contact forms</li>
            </ul>

            <h2>No Financial Advice</h2>
            <p>
              The information on this website is for <strong>educational and research
              purposes only</strong>. Nothing here is financial, investment or legal advice.
              Before making any financial decision, you should consider your own situation and, if
              needed, speak to a qualified professional.
            </p>

            <h2>Our Tools Do Not Trade For You</h2>
            <p>
              Atlas Quantum provides research and analysis tools. We are not a broker, we do not
              execute trades and we never hold or control your money. Any trading you do is your
              own responsibility.
            </p>

            <h2>Account Registration</h2>
            <p>
              When you register, you agree to provide accurate information. Keep your account
              details safe and let us know straight away if you think someone else is using them.
            </p>

            <h2>Intellectual Property</h2>
            <p>
              All content on this website, including text, graphics, logos and software, belongs
              to Atlas Quantum or its licensors. You may not copy or reuse it without our written
              permission.
            </p>

            <h2>Limitation Of Liability</h2>
            <p>
              We work hard to keep the information on this site accurate and useful, but we cannot
              guarantee it is always complete or up to date. To the fullest extent allowed by law,
              Atlas Quantum is not liable for any loss or damage that comes from using this
              website or relying on its content.
            </p>

            <h2>Third Party Links</h2>
            <p>
              The site may link to external websites. We do not control those sites and we are not
              responsible for their content or their privacy practices.
            </p>

            <h2>Changes To These Terms</h2>
            <p>
              We may update these terms from time to time. The latest version will always be
              posted on this page. By continuing to use the site after changes are posted, you
              accept the updated terms.
            </p>

            <h2>Contact Us</h2>
            <p>
              Questions about these terms? Visit our{' '}
              <Link to="/contact/" style={{ color: '#4f7d00', textDecoration: 'underline' }}>contact page</Link> and
              we will be happy to help.
            </p>
            <p>Last updated: October 2026.</p>
          </div>
        </Container>
      </section>
    </>
  )
}
