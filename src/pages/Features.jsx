import usePageMeta from '../hooks/usePageMeta.js'
import Container from '../components/Container.jsx'
import PageHero from '../components/PageHero.jsx'
import Icon from '../components/Icons.jsx'
import CtaBand from '../components/CtaBand.jsx'

const features = [
  {
    icon: 'eye',
    title: 'Pattern Recognition',
    text: 'Spot possible patterns and setups that are easy to miss when you review markets by hand.',
  },
  {
    icon: 'trending',
    title: 'Trend Insights',
    text: 'Understand the general direction of a market with clear, easy to read signals.',
  },
  {
    icon: 'shield',
    title: 'Risk Management',
    text: 'Bring risk into the conversation early, before you make a decision.',
  },
  {
    icon: 'database',
    title: 'Market Analysis',
    text: 'Bring market information together so you can see the bigger picture without digging through endless charts.',
  },
  {
    icon: 'book',
    title: 'Trading Research',
    text: 'Keep your research in one clear, structured place instead of scattered across tabs.',
  },
  {
    icon: 'list',
    title: 'Plain Language Summaries',
    text: 'No confusing jargon. Read simple summaries that help you understand what the data suggests.',
  },
  {
    icon: 'clock',
    title: 'Trend Monitoring',
    text: 'Stay aware of how markets are moving without constant manual checking.',
  },
  {
    icon: 'zap',
    title: 'Signal Highlights',
    text: 'See the signals worth your attention first, so nothing important slips past you.',
  },
]

export default function Features() {
  usePageMeta({
    title: 'Atlas Quantum Features | Pattern Recognition And Risk Tools',
    description:
      'Discover Atlas Quantum features built for clearer market analysis. Spot patterns, track trends and check risk before you trade. Sign up free today.',
  })

  return (
    <>
      <PageHero
        crumb="Features"
        title="Features Built For Clearer Decisions"
        lead="Discover practical AI powered tools for market analysis and trading research. Everything is designed to be simple, honest and useful."
      />
      <section className="section">
        <Container>
          <div className="card-grid-3">
            {features.map((f) => (
              <div className="card" key={f.title}>
                <span className="card-icon">
                  <Icon name={f.icon} size={22} />
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-purple">
        <Container>
          <div className="section-head">
            <h2>Practical Tools For Clearer Market Decisions</h2>
            <p className="lead">
              Every feature is built for one job: helping you see the market more clearly. No
              clutter, no noise and no false promises.
            </p>
          </div>
        </Container>
      </section>

      <CtaBand
        title="Ready To Try These Tools?"
        lead="Create your free account and see how Atlas Quantum fits into your own research routine."
      />
    </>
  )
}
