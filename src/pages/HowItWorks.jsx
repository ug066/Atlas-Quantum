import usePageMeta from '../hooks/usePageMeta.js'
import Container from '../components/Container.jsx'
import PageHero from '../components/PageHero.jsx'
import CtaBand from '../components/CtaBand.jsx'

const stages = [
  {
    num: '01',
    title: 'Market Data',
    text: 'The platform gathers and organises market information from across the assets you care about. Stocks, crypto, forex and more, all in one view.',
  },
  {
    num: '02',
    title: 'AI Analysis',
    text: 'Our AI reviews the data for patterns, trends and signals you might miss by hand. It works through the numbers so you do not have to.',
  },
  {
    num: '03',
    title: 'Review Your Insights',
    text: 'You get clear, plain language summaries that show what the data is actually telling you. No jargon, no walls of numbers.',
  },
  {
    num: '04',
    title: 'Your Decision',
    text: 'You decide what to do, based on your own research, goals and risk. Every choice stays with you, because nobody knows your situation better than you do.',
  },
]

const steps = [
  {
    num: '1',
    title: 'Create Your Free Account',
    text: 'Sign up in under two minutes. No payment details, no pressure and no commitment.',
  },
  {
    num: '2',
    title: 'Explore The Markets',
    text: 'Look through the markets and assets that interest you, and get comfortable with the layout.',
  },
  {
    num: '3',
    title: 'Review The Analysis',
    text: 'Read the AI assisted summaries and signals to understand what the data suggests.',
  },
  {
    num: '4',
    title: 'Check The Risk',
    text: 'Think about the downside, not just the upside, before you take any action.',
  },
  {
    num: '5',
    title: 'Make Your Choice',
    text: 'Use everything you have learned to make a decision that suits your own goals and circumstances.',
  },
]

export default function HowItWorks() {
  usePageMeta({
    title: 'How Atlas Quantum Works | Simple Setup Guide',
    description:
      'See how Atlas Quantum works in four simple stages. From market data to your own decision, get the full picture before you trade. Sign up today.',
  })

  return (
    <>
      <PageHero
        crumb="How It Works"
        title="How Atlas Quantum Works"
        lead="Four simple stages, from raw market data to your own informed decision. Here is the full picture."
      />

      <section className="section">
        <Container>
          <div className="card-grid-4">
            {stages.map((stage) => (
              <div className="card" key={stage.num}>
                <div className="step-num">{stage.num}</div>
                <h3>{stage.title}</h3>
                <p>{stage.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="section-head">
            <h2>Five Simple Steps To Get Started</h2>
            <p className="lead">
              The tools support your research, but every decision stays with you.
            </p>
          </div>
          <div className="card-grid-5">
            {steps.map((step) => (
              <div className="card" key={step.num}>
                <div className="step-num">{step.num}</div>
                <h3 style={{ fontSize: '1.05rem' }}>{step.title}</h3>
                <p style={{ fontSize: '0.9rem' }}>{step.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        title="See How It Feels First Hand"
        lead="Sign up free and walk through the platform at your own pace. If it is not for you, you have lost nothing."
      />
    </>
  )
}
