import usePageMeta from '../hooks/usePageMeta.js'
import Container from '../components/Container.jsx'
import PageHero from '../components/PageHero.jsx'
import Checklist from '../components/Checklist.jsx'
import CtaBand from '../components/CtaBand.jsx'

export default function Review() {
  usePageMeta({
    title: 'Atlas Quantum Review | An Honest Look At The Platform',
    description:
      'An honest, independent Atlas Quantum review for traders worldwide. What it offers, how it works, who it suits, and the key pros and cons to weigh up.',
  })

  return (
    <>
      <PageHero
        crumb="Review"
        title="Atlas Quantum Review: An Honest Look"
        lead="What the platform offers, how it works, who it suits and the pros and cons to weigh up. No hype, just the facts as we see them."
      />

      <section className="section">
        <Container>
          <div className="legal">
            <h2>What Is Atlas Quantum?</h2>
            <p>
              Atlas Quantum is an <strong>AI powered market research platform</strong>. It brings
              market data, price patterns and risk signals together in one dashboard, then
              explains them in plain language.
            </p>
            <p>
              One thing to be clear about right away: Atlas Quantum is not a broker. It does not
              hold your money, it does not execute trades and it does not give financial advice.
              It is a research tool, and that is exactly how you should treat it.
            </p>

            <h2>How The Platform Works</h2>
            <p>
              The workflow is simple. The platform gathers market data, the AI looks for patterns
              and trends, you review the plain language summaries and then you make your own
              decision. Four stages, no black boxes.
            </p>
            <p>
              What we like about this setup is that <strong>you stay in control at every
              step</strong>. The AI never takes over and nothing happens without you.
            </p>

            <h2>Key Features At A Glance</h2>
          </div>
          <div style={{ maxWidth: 560 }}>
            <Checklist
              items={[
                'Pattern recognition across the markets you follow',
                'Trend insights with clear, easy to read signals',
                'Risk checkpoints built into your research flow',
                'Plain language summaries instead of jargon',
                'One organised place for all your market research',
              ]}
            />
          </div>
          <div className="legal" style={{ marginTop: 30 }}>
            <h2>Who Atlas Quantum Suits</h2>
          </div>
          <div style={{ maxWidth: 560 }}>
            <Checklist
              items={[
                'Beginners who want clear market information without the jargon',
                'Busy traders who want to research faster',
                'Anyone who wants risk front and centre before they decide',
                'People who prefer structure over scattered browser tabs',
              ]}
            />
          </div>
          <div className="legal" style={{ marginTop: 30 }}>
            <h2>Pros And Cons</h2>
          </div>

          <div className="review-cols">
            <div className="card" style={{ borderTop: '4px solid #713dda' }}>
              <h3 style={{ marginBottom: 14 }}>What We Like</h3>
              <Checklist
                items={[
                  'Plain language everywhere, no finance degree needed',
                  'Risk is part of the process, not an afterthought',
                  'You keep full control of every decision',
                  'Clear structure from data to decision',
                ]}
              />
            </div>
            <div className="card" style={{ borderTop: '4px solid #d92d20' }}>
              <h3 style={{ marginBottom: 14 }}>What To Watch</h3>
              <Checklist
                items={[
                  'It will not make decisions for you, and it should not',
                  'No tool can remove trading risk, including this one',
                  'You still need to learn the basics of trading',
                  'If you want guaranteed returns, this is not it',
                ]}
              />
            </div>
          </div>

          <div className="legal">
            <h2 style={{ marginTop: 36 }}>Our Verdict</h2>
            <p>
              Atlas Quantum is a solid research tool for traders who want clearer market
              information. It will not make decisions for you, and that is the point. It will help
              you do your own research <strong>faster and with more structure</strong>.
            </p>
            <p>
              It is not a magic money machine. If that is what you are looking for, walk away. If
              you want an honest, plain language research tool that keeps risk in the conversation,
              it is worth a closer look.
            </p>
          </div>
        </Container>
      </section>

      <CtaBand
        title="Try It And Judge For Yourself"
        lead="The best review is your own experience. Sign up free and see how the platform fits your research routine."
      />
    </>
  )
}
