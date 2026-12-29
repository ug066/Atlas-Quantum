import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta.js'
import Container from '../components/Container.jsx'
import Icon from '../components/Icons.jsx'
import Checklist from '../components/Checklist.jsx'
import FaqList from '../components/FaqList.jsx'
import RegisterForm from '../components/RegisterForm.jsx'

const products = [
  {
    icon: 'eye',
    name: 'Patterns',
    text: 'AI scans price history and structure to flag patterns worth a second look.',
    tone: 'yellow',
  },
  {
    icon: 'trending',
    name: 'Trends',
    text: 'Follow the general direction of a market with clear, easy to read signals.',
    tone: 'teal',
  },
  {
    icon: 'shield',
    name: 'Risk',
    text: 'See the downside before you commit, so every decision is more considered.',
    tone: 'pink',
  },
]

const stages = [
  {
    num: '01',
    title: 'Market Data',
    text: 'The platform gathers and organises market information from across the assets you care about.',
  },
  {
    num: '02',
    title: 'AI Analysis',
    text: 'Our AI reviews the data for patterns, trends and signals you might miss by hand.',
  },
  {
    num: '03',
    title: 'Review Your Insights',
    text: 'You get clear, plain language summaries that show what the data is actually telling you.',
  },
  {
    num: '04',
    title: 'Your Decision',
    text: 'You decide what to do, based on your own research, goals and risk. Every choice stays with you.',
  },
]

const whys = [
  {
    icon: 'zap',
    title: 'Faster Market Research',
    text: 'Let AI scan for patterns so you can spend your time thinking, not sorting.',
  },
  {
    icon: 'layers',
    title: 'Better Organisation',
    text: 'Organise your research in one place and spend less time chasing scattered information.',
  },
  {
    icon: 'search',
    title: 'Clear Information',
    text: 'Cover more ground in less time and focus on the opportunities that look most relevant.',
  },
  {
    icon: 'target',
    title: 'Structured Decisions',
    text: 'Follow a clearer process instead of reacting to market noise.',
  },
]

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
    title: 'Risk Awareness',
    text: 'See potential risk factors before you act, so your decisions are more considered.',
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
]

const steps = [
  {
    num: '1',
    title: 'Create Your Free Account',
    text: 'Sign up in under two minutes. No payment details, no pressure.',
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

const testimonials = [
  {
    initials: 'JD',
    quote: 'After years of staring at charts, this is the first tool that just explains things to me.',
    name: 'James D., Retail Trader',
  },
  {
    initials: 'MK',
    quote: 'It does not trade for me. It helps me think. That is exactly what I wanted.',
    name: 'Maya K., Swing Trader',
  },
  {
    initials: 'TR',
    quote: 'I check the risk view before every trade now. It has saved me from some bad calls.',
    name: 'Tom R., Part Time Trader',
  },
  {
    initials: 'SL',
    quote: 'Plain language, no hype. I finally understand what the signals are saying.',
    name: 'Sara L., Crypto Trader',
  },
]

const values = [
  {
    icon: 'shield',
    title: 'Honest By Design',
    text: 'We tell you what AI can do, and what it cannot. No hype and no fake promises.',
  },
  {
    icon: 'globe',
    title: 'Built For Everyone',
    text: 'Plain language tools for beginners and busy traders alike. No finance degree needed.',
  },
  {
    icon: 'target',
    title: 'Risk First',
    text: 'Risk stays in the conversation from your first click to your final decision.',
  },
]

const trust = [
  {
    icon: 'eye',
    title: 'Clear Signals, Not Hype',
    text: 'Every insight is explained in plain language, so you always know what the data is saying.',
  },
  {
    icon: 'database',
    title: 'Your Data Stays Yours',
    text: 'We never share your details and we never touch your money. Your broker stays your broker.',
  },
  {
    icon: 'list',
    title: 'Plain Language Everywhere',
    text: 'No jargon and no walls of numbers. Just clear summaries you can actually use.',
  },
]

const homeFaqs = [
  {
    q: 'What Is Atlas Quantum?',
    a: 'Atlas Quantum is an AI powered platform for market research and analysis. It helps you spot patterns, follow trends and check risk before you trade. We are not a broker and we never hold or trade your money.',
  },
  {
    q: 'Is Atlas Quantum Right For Beginners?',
    a: 'Yes. The tools are built to present market information in plain, clear language, so you do not need a finance background to get value from them. You should still learn the basics of trading and risk before you commit real money.',
  },
  {
    q: 'Does AI Trading Actually Work?',
    a: 'AI tools can help you work with market information more quickly, but they do not remove risk. AI can assist with pattern recognition, trend analysis and research. What AI cannot do is predict markets with certainty.',
  },
  {
    q: 'Is There A Mobile App?',
    a: 'Atlas Quantum runs in your browser, which means you can use it from most devices with an internet connection. For the latest details on device support, check the platform directly.',
  },
  {
    q: 'How Do I Get Started With Atlas Quantum?',
    a: 'Start by exploring the platform and the resources on this site. Read through how the tools work and make sure you understand the risks. When you are ready, sign up through the register page and our team will point you in the right direction.',
  },
]

const marketLogos = ['NASDAQ', 'NYSE', 'LSE', 'FOREX', 'CRYPTO', 'INDICES', 'COMMODITIES', 'ENERGY']

export default function Home() {
  usePageMeta({
    title: 'Atlas Quantum | AI Trading And Market Analysis',
    description:
      'See markets clearly with Atlas Quantum. Spot patterns, track trends and check risk with simple AI tools. Sign up free today.',
  })

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <Container>
          <div className="hero-inner">
            <div className="hero-copy">
              <h1>Atlas Quantum: AI Trading Analysis Made Clear</h1>
              <p className="hero-sub">
                Atlas Quantum helps you spot market patterns, track trends and check risk with
                simple AI tools. No fancy words. Just clear insights you can use.
              </p>
              <div className="hero-cta">
                <a href="#signup" className="btn btn-primary btn-lg">
                  Sign Up Now
                </a>
              </div>
            </div>
            <div className="hero-media">
              <img
                className="hero-shot"
                src="/images/ATLAS-QUANTUM-img01.webp"
                alt="Atlas Quantum trading dashboard"
                width="800"
                height="800"
                loading="eager"
                decoding="sync"
                fetchPriority="high"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Market coverage marquee */}
      <section className="logos-section">
        <Container>
          <span className="subhead">Built For Global Markets</span>
          <div className="logo-wrap">
            <marquee
              className="logo-marquee"
              direction="left"
              behavior="scroll"
              scrollamount="5"
              aria-label="Market coverage"
            >
              {marketLogos.map((logo) => (
                <span className="logo-item" key={logo}>{logo}</span>
              ))}
            </marquee>
            <span className="logo-fade left" />
            <span className="logo-fade right" />
          </div>
        </Container>
      </section>

      {/* What Is Atlas Quantum */}
      <section className="section">
        <Container>
          <div className="what-grid">
            <div className="what-media">
              <img
                src="/images/Atlas-Quantum-03.webp"
                alt="Atlas Quantum market research"
                width="1024"
                height="1024"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div>
              <div className="section-head left">
                <h2>What Is Atlas Quantum?</h2>
                <p className="lead">
                  Atlas Quantum is built around one idea:{' '}
                  <strong>making market research easier to understand</strong>, so you can act
                  with more confidence.
                </p>
                <p className="lead">
                  We are an AI powered market research platform, not a broker. Our tools gather
                  market data, spot possible patterns and highlight risk before you commit. You
                  get clear summaries you can actually use.
                </p>
              </div>
              <Checklist
                items={[
                  'Plain language insights, no finance degree needed',
                  'Pattern and trend tools that save you hours of manual chart work',
                  'Risk checkpoints built into every stage of your research',
                  'Your money stays with your broker. We never touch it',
                ]}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* How Atlas Quantum Works */}
      <section className="section">
        <Container>
          <div className="section-head">
            <h2>How Atlas Quantum Works</h2>
            <p className="lead">
              Four simple stages, from raw market data to your own informed decision. Nothing
              happens without you.
            </p>
          </div>
          <div className="card-grid-4">
            {stages.map((stage) => (
              <div className="card" key={stage.num}>
                <div className="step-num">{stage.num}</div>
                <h3>{stage.title}</h3>
                <p>{stage.text}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/how-it-works/" className="btn-border" style={{ padding: '12px 24px' }}>
              See How It Works
            </Link>
          </div>
        </Container>
      </section>

      {/* Products */}
      <section className="section-purple">
        <Container>
          <div className="section-head">
            <h2>Unlock The Power Of AI Analysis</h2>
            <p className="lead">
              Three focused tools, each built for one job. Curated for everyday traders and
              designed for purpose, not noise.
            </p>
          </div>
          <div className="products-flex">
            {products.map((p) => (
              <div className="product-box" key={p.name}>
                <div className="product-top">
                  <span className="product-icon">
                    <Icon name={p.icon} size={26} />
                  </span>
                  <div className="product-name">{p.name}</div>
                </div>
                <div className={`product-highlight ${p.tone}`}>
                  <p>{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Why Use AI Trading Tools */}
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
            {whys.map((w) => (
              <div className="card" key={w.title}>
                <span className="card-icon">
                  <Icon name={w.icon} size={24} />
                </span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Focused Research Tools */}
      <section className="section">
        <Container>
          <div className="section-head">
            <h2>A Focused Set Of Research Tools</h2>
            <p className="lead">
              Built around patterns, trends, risk and clear analysis. Nothing more than you need.
            </p>
          </div>
          <div className="card-grid-3">
            {features.map((f) => (
              <div className="card" key={f.title}>
                <span className="card-icon">
                  <Icon name={f.icon} size={24} />
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <a
              href="https://vectorai360.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark btn-lg"
            >
              Explore All Features
            </a>
          </div>
        </Container>
      </section>

      {/* How To Use Atlas Quantum */}
      <section className="section">
        <Container>
          <div className="section-head">
            <h2>How To Use Atlas Quantum</h2>
            <p className="lead">
              Five simple steps. The tools support your research, but every decision stays with
              you.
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

      {/* Testimonials */}
      <section className="section">
        <Container>
          <div className="testimonials-grid">
            <div className="section-head left">
              <h2>Testimonials From Our Traders</h2>
              <p className="lead">Hear from our community and start your journey with us today.</p>
            </div>
            <div className="testimonial-cards">
              {testimonials.map((t) => (
                <div className="testimonial-card" key={t.initials}>
                  <div>
                    <div className="client-img">{t.initials}</div>
                    <p className="testimonial-quote">&ldquo;{t.quote}&rdquo;</p>
                  </div>
                  <div className="testimonial-name">{t.name}</div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="section-purple">
        <Container>
          <div className="values-grid">
            <div className="values-media">
              <img
                src="/images/Atlas-Quantum-02.webp"
                alt="Atlas Quantum platform"
                width="609"
                height="1024"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div>
              <div className="section-head left">
                <h2>Built On Three Simple Promises</h2>
                <p className="lead">
                  These are not marketing lines. They are how we build every tool we ship.
                </p>
              </div>
              <div className="values-stack">
                {values.map((v) => (
                  <div className="card" key={v.title}>
                    <span className="card-icon">
                      <Icon name={v.icon} size={24} />
                    </span>
                    <h3>{v.title}</h3>
                    <p>{v.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Trust / features */}
      <section className="section">
        <Container>
          <div className="section-head left">
            <h2>Trading You Can Trust</h2>
            <p className="lead">
              We make market research simple and safe with tools you can rely on.
            </p>
          </div>
          <div className="card-grid-3">
            {trust.map((f) => (
              <div className="card" key={f.title}>
                <span className="card-icon">
                  <Icon name={f.icon} size={24} />
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Risk band */}
      <section className="section-purple">
        <Container>
          <div className="split">
            <div className="section-head left">
              <h2>We Keep Risk Front And Centre</h2>
              <p className="lead">
                No tool can remove risk from trading. Ours make it <strong>easier to see</strong>,
                so you can plan around it.
              </p>
            </div>
            <Checklist
              items={[
                'AI can help with pattern recognition and trend analysis',
                'AI cannot predict markets with certainty',
                'Only trade money you can afford to lose',
                'Never trust a platform that promises guaranteed returns',
              ]}
            />
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="section">
        <Container>
          <div className="section-head">
            <h2>Frequently Asked Questions</h2>
          </div>
          <FaqList items={homeFaqs} />
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/faq/" className="btn-border" style={{ padding: '12px 24px' }}>
              See All FAQs
            </Link>
          </div>
        </Container>
      </section>

      {/* Review teaser */}
      <section className="section">
        <Container>
          <div className="split">
            <div className="section-head left">
              <h2>Want A Closer Look First?</h2>
              <p className="lead">
                Read the honest, independent Atlas Quantum review. What the platform offers, how
                it works, who it suits and the pros and cons to weigh up.
              </p>
            </div>
            <div>
              <Link to="/atlas-quantum-review/" className="btn btn-dark btn-lg">
                Read The Atlas Quantum Review
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA with form */}
      <section className="cta-band" id="signup">
        <Container>
          <h2>AI Trading. For Everyone.</h2>
          <p>
            Sign up today for free access to the Atlas Quantum platform with plain language
            market insights.
          </p>
          <div style={{ maxWidth: 560, margin: '32px auto 0' }}>
            <RegisterForm />
          </div>
        </Container>
      </section>
    </>
  )
}
