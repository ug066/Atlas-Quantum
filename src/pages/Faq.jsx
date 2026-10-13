import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta.js'
import Container from '../components/Container.jsx'
import PageHero from '../components/PageHero.jsx'
import FaqList from '../components/FaqList.jsx'
import CtaBand from '../components/CtaBand.jsx'

const faqs = [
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
    q: 'Is Atlas Quantum Legit?',
    a: 'Atlas Quantum is a provider of informational tools for market research and analysis. It is not a broker and it does not hold or trade your money on your behalf. As with any financial tool, it is worth doing your own research and reading the risk disclaimer before you start.',
  },
  {
    q: 'Is There A Mobile App?',
    a: 'Atlas Quantum runs in your browser, which means you can use it from most devices with an internet connection. For the latest details on device support, check the platform directly.',
  },
  {
    q: 'How Much Does It Cost To Sign Up?',
    a: 'Registration is free and there is no payment required to create an account. For the most up to date information on pricing and account options, check the platform directly.',
  },
  {
    q: 'Do I Need Experience To Use AI Trading Tools?',
    a: 'No. Atlas Quantum is designed to present market information in plain, clear language, so you do not need a finance background to get value from it. It is still important to understand the basics of trading and risk before you commit real money.',
  },
  {
    q: 'Are AI Trading Tools Legit?',
    a: 'Legitimacy varies from one product to another, so it is always worth checking a platform’s terms, privacy policy and risk disclaimer before you commit. Be cautious of any platform that promises guaranteed returns or claims you can make money automatically with no risk.',
  },
  {
    q: 'Does Atlas Quantum Give Financial Advice?',
    a: 'No. Our tools present information and analysis. They do not tell you what to buy or sell. Every decision is yours, and you should consider your own goals and circumstances before acting.',
  },
  {
    q: 'How Do I Get Started With Atlas Quantum?',
    a: 'Start by exploring the platform and the resources on this site. Read through how the tools work, review the features that matter to you, and make sure you understand the risks. When you are ready, sign up through the register page and our team can point you in the right direction.',
  },
]

export default function Faq() {
  usePageMeta({
    title: 'Atlas Quantum FAQ | Answers To Common Questions',
    description:
      'Find honest answers to common questions about Atlas Quantum, AI trading, market research and risk. Clear information for traders worldwide.',
  })

  return (
    <>
      <PageHero
        crumb="FAQ"
        title="Frequently Asked Questions"
        lead="Honest answers to the questions we get asked most. If you need more detail, head to the contact page."
      />
      <section className="section">
        <Container>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <FaqList items={faqs} />
          </div>
          <p style={{ textAlign: 'center', marginTop: 34, color: 'var(--muted)' }}>
            Still have questions? <Link to="/contact/" style={{ color: '#4f7d00', textDecoration: 'underline' }}>Get in touch</Link> and
            our team will help.
          </p>
        </Container>
      </section>
      <CtaBand
        title="Ready To Get Started?"
        lead="Your questions are answered. Now see the platform for yourself with a free account."
      />
    </>
  )
}
