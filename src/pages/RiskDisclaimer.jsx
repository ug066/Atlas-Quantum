import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta.js'
import Container from '../components/Container.jsx'
import PageHero from '../components/PageHero.jsx'
import Callout from '../components/Callout.jsx'

export default function RiskDisclaimer() {
  usePageMeta({
    title: 'Risk Disclaimer | Atlas Quantum',
    description:
      'Read the Atlas Quantum risk disclaimer. Understand the risks of trading and investing, and the limits of AI generated information.',
  })

  return (
    <>
      <PageHero
        crumb="Risk Disclaimer"
        title="Risk Disclaimer"
        lead="Trading is risky. Please read this page carefully before you use our tools or commit any money to the markets."
      />
      <section className="section">
        <Container>
          <div className="legal">
            <div style={{ marginBottom: 30 }}>
              <Callout variant="caution">
                <p>
                  <strong>Warning:</strong> Trading and investing involve significant risk. You
                  could lose part or all of the money you put in. Never trade money you cannot
                  afford to lose.
                </p>
              </Callout>
            </div>

            <h2>Trading Involves Real Risk</h2>
            <p>
              The value of investments can go down as well as up. Past performance never
              guarantees future results. Markets can move fast, and losses can happen quickly.
            </p>
            <p>
              Before you trade, take an honest look at your own situation. Know how much you can
              afford to lose, and set limits that protect you.
            </p>

            <h2>We Do Not Give Financial Advice</h2>
            <p>
              Nothing on this website is financial, investment or legal advice. Our tools present
              information and analysis. They do not tell you what to buy or sell, and they do not
              know your personal goals or circumstances.
            </p>
            <p>
              If you are unsure about any financial decision, speak to a qualified professional
              who understands your situation.
            </p>

            <h2>Limits Of AI Generated Information</h2>
            <p>
              AI tools can help with pattern recognition, trend analysis and research. What they
              cannot do is predict the future. AI generated signals and summaries can be wrong,
              incomplete or out of date.
            </p>
            <p>
              Always check information yourself before you act on it. Treat AI output as a
              starting point for your own research, never as a guarantee.
            </p>

            <h2>No Guarantees, Ever</h2>
            <p>
              Be careful with any platform that promises guaranteed returns or claims you can make
              money automatically with no risk. Those promises are not real. If something sounds
              too good to be true, it almost always is.
            </p>

            <h2>Your Responsibility</h2>
            <p>
              Every trading decision you make is your own. You are responsible for your own
              research, your own choices and your own money. Our tools are here to support your
              research, not to make decisions for you.
            </p>

            <h2>Educational Purpose Only</h2>
            <p>
              This website is provided for educational and informational purposes only. Atlas
              Quantum is not a broker, we do not execute trades and we never hold or control your
              money.
            </p>
            <p>
              If you have questions about anything on this page, visit our{' '}
              <Link to="/contact/" style={{ color: '#4f7d00', textDecoration: 'underline' }}>contact page</Link> and
              we will do our best to help.
            </p>
            <p>Last updated: October 2026.</p>
          </div>
        </Container>
      </section>
    </>
  )
}
