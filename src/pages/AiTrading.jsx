import usePageMeta from '../hooks/usePageMeta.js'
import Container from '../components/Container.jsx'
import PageHero from '../components/PageHero.jsx'
import Icon from '../components/Icons.jsx'
import Checklist from '../components/Checklist.jsx'
import CtaBand from '../components/CtaBand.jsx'

const reads = [
  {
    icon: 'eye',
    title: 'Pattern Recognition',
    text: 'AI scans price history and structure to flag patterns worth a second look. It does the sorting. You do the thinking.',
  },
  {
    icon: 'trending',
    title: 'Trend Analysis',
    text: 'AI tracks the general direction of a market and shows it in simple signals, so you are not guessing from a busy chart.',
  },
  {
    icon: 'shield',
    title: 'Risk Checks',
    text: 'AI brings risk into the conversation early, so you think about the downside before you commit to a trade.',
  },
  {
    icon: 'list',
    title: 'Plain Language Summaries',
    text: 'AI turns raw data into short, readable summaries that explain what the market is actually doing.',
  },
]

export default function AiTrading() {
  usePageMeta({
    title: 'What Is AI Trading And How Does It Work?',
    description:
      'AI trading explained in plain language. See how AI tools spot patterns, track trends and support smarter decisions. Start free with Atlas Quantum.',
  })

  return (
    <>
      <PageHero
        crumb="AI Trading"
        title="What Is AI Trading?"
        lead="AI trading is about using software to study markets, not about handing your money to a robot. Here is how it actually works."
      />

      <section className="section">
        <Container>
          <div className="split">
            <div className="section-head">
              <h2>How AI Tools Read The Markets</h2>
              <p className="lead">
                AI tools work through large amounts of market data far faster than a person can.
                They look for <strong>repeating patterns</strong>, measure
                <strong> trend strength</strong> and flag <strong>risk factors</strong>.
              </p>
              <p className="lead">
                The key word is support. AI gives you organised information. It does not know your
                goals, your budget or your limits, so it should never make decisions for you.
              </p>
            </div>
            <Checklist
              items={[
                'AI works with information, not with your money',
                'AI spots patterns faster than manual chart reading',
                'AI summaries are only useful if you understand them',
                'Every final decision stays in your hands',
              ]}
            />
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="section-head">
            <h2>What AI Trading Tools Can Do For You</h2>
          </div>
          <div className="card-grid-4">
            {reads.map((r) => (
              <div className="card" key={r.title}>
                <span className="card-icon">
                  <Icon name={r.icon} size={22} />
                </span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-purple">
        <Container>
          <div className="split">
            <div className="section-head">
              <h2>What AI Cannot Do</h2>
              <p className="lead">
                Honesty matters more than hype. Here is what no AI tool, including ours, can
                promise you.
              </p>
            </div>
            <div style={{ color: 'var(--cream)' }}>
              <Checklist
                items={[
                  'AI cannot predict markets with certainty',
                  'AI cannot remove risk from trading',
                  'AI cannot guarantee returns, ever',
                  'AI cannot replace your own judgement',
                ]}
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="section-head">
            <h2>Why Use AI Trading Tools?</h2>
            <p className="lead">
              AI trading tools don&apos;t replace your judgement. They help you do your best
              thinking, faster.
            </p>
          </div>
          <div className="card-grid-4">
            <div className="card">
              <span className="card-icon"><Icon name="zap" size={22} /></span>
              <h3>Faster Market Research</h3>
              <p>Let AI scan for patterns so you can spend your time thinking, not sorting.</p>
            </div>
            <div className="card">
              <span className="card-icon"><Icon name="layers" size={22} /></span>
              <h3>Better Organisation</h3>
              <p>Organise your research in one place and spend less time chasing scattered information.</p>
            </div>
            <div className="card">
              <span className="card-icon"><Icon name="search" size={22} /></span>
              <h3>Clear Information</h3>
              <p>Cover more ground in less time and focus on the opportunities that look most relevant.</p>
            </div>
            <div className="card">
              <span className="card-icon"><Icon name="target" size={22} /></span>
              <h3>Structured Decisions</h3>
              <p>Follow a clearer process instead of reacting to market noise.</p>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand
        title="See AI Trading Tools In Action"
        lead="Create your free Atlas Quantum account and see how AI assisted research works on the markets you follow."
      />
    </>
  )
}
