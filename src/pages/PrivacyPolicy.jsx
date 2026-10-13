import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta.js'
import Container from '../components/Container.jsx'
import PageHero from '../components/PageHero.jsx'

export default function PrivacyPolicy() {
  usePageMeta({
    title: 'Privacy Policy | Atlas Quantum',
    description:
      'Read the Atlas Quantum privacy policy. Learn what information we collect, how we use it, and the choices you have about your personal data.',
  })

  return (
    <>
      <PageHero
        crumb="Privacy Policy"
        title="Privacy Policy"
        lead="Your privacy matters to us. This policy explains what we collect, why we collect it and the choices you have."
      />
      <section className="section">
        <Container>
          <div className="legal">
            <h2>Information We Collect</h2>
            <p>
              When you register or contact us, we collect the details you share with us. This
              includes your <strong>first name, last name, email address and phone number</strong>.
            </p>
            <p>
              We also collect basic technical information when you visit the site, such as your
              browser type and the pages you look at. This helps us understand how the site is
              used.
            </p>

            <h2>How We Use Your Information</h2>
            <p>We use the information you give us to:</p>
            <ul>
              <li>Set up and manage your account</li>
              <li>Respond to your questions and requests</li>
              <li>Send you the next steps to access the platform</li>
              <li>Improve the website and our tools</li>
            </ul>
            <p>We do not sell your personal information to third parties. Full stop.</p>

            <h2>Cookies</h2>
            <p>
              We may use small files called cookies to remember your preferences and understand
              how visitors use the site. You can turn cookies off in your browser settings,
              although some parts of the site may not work as well without them.
            </p>

            <h2>Sharing Your Information</h2>
            <p>
              We only share your information with service providers who help us run the platform,
              and only as much as they need to do their job. We never share your details for
              marketing purposes without your consent.
            </p>

            <h2>Data Security</h2>
            <p>
              We take reasonable steps to protect your information from loss, misuse and
              unauthorised access. No method of sending data over the internet is completely
              secure, so we cannot guarantee absolute security.
            </p>

            <h2>Your Rights</h2>
            <p>Depending on where you live, you may have the right to:</p>
            <ul>
              <li>Ask what personal information we hold about you</li>
              <li>Ask us to correct information that is wrong</li>
              <li>Ask us to delete your personal information</li>
              <li>Object to certain uses of your information</li>
            </ul>
            <p>To use any of these rights, just contact us and we will help.</p>

            <h2>Children</h2>
            <p>
              This website is not intended for people under the age of 18, and we do not knowingly
              collect information from children.
            </p>

            <h2>Changes To This Policy</h2>
            <p>
              We may update this policy from time to time. When we do, we will post the new version
              on this page with an updated date at the bottom.
            </p>

            <h2>Contact Us</h2>
            <p>
              If you have any questions about this policy or how your information is handled, head
              to our <Link to="/contact/" style={{ color: '#4f7d00', textDecoration: 'underline' }}>contact page</Link> and
              we will get back to you.
            </p>
            <p>Last updated: October 2026.</p>
          </div>
        </Container>
      </section>
    </>
  )
}
