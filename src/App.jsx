import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Features from './pages/Features.jsx'
import HowItWorks from './pages/HowItWorks.jsx'
import AiTrading from './pages/AiTrading.jsx'
import Contact from './pages/Contact.jsx'
import Register from './pages/Register.jsx'
import Faq from './pages/Faq.jsx'
import Review from './pages/Review.jsx'
import PrivacyPolicy from './pages/PrivacyPolicy.jsx'
import Terms from './pages/Terms.jsx'
import RiskDisclaimer from './pages/RiskDisclaimer.jsx'
import ThankYou from './pages/ThankYou.jsx'
import NotFound from './pages/NotFound.jsx'

const LazyFeatures = lazy(() => import('./pages/Features.jsx'))
const LazyHowItWorks = lazy(() => import('./pages/HowItWorks.jsx'))
const LazyAiTrading = lazy(() => import('./pages/AiTrading.jsx'))
const LazyContact = lazy(() => import('./pages/Contact.jsx'))
const LazyRegister = lazy(() => import('./pages/Register.jsx'))
const LazyFaq = lazy(() => import('./pages/Faq.jsx'))
const LazyReview = lazy(() => import('./pages/Review.jsx'))
const LazyPrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy.jsx'))
const LazyTerms = lazy(() => import('./pages/Terms.jsx'))
const LazyRiskDisclaimer = lazy(() => import('./pages/RiskDisclaimer.jsx'))
const LazyThankYou = lazy(() => import('./pages/ThankYou.jsx'))
const LazyNotFound = lazy(() => import('./pages/NotFound.jsx'))

function ScrollToTop() {
  const location = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.key])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/features/" element={<LazyFeatures />} />
            <Route path="/how-it-works/" element={<LazyHowItWorks />} />
            <Route path="/ai-trading/" element={<LazyAiTrading />} />
            <Route path="/contact/" element={<LazyContact />} />
            <Route path="/register/" element={<LazyRegister />} />
            <Route path="/faq/" element={<LazyFaq />} />
            <Route path="/atlas-quantum-review/" element={<LazyReview />} />
            <Route path="/privacy-policy/" element={<LazyPrivacyPolicy />} />
            <Route path="/terms-and-conditions/" element={<LazyTerms />} />
            <Route path="/risk-disclaimer/" element={<LazyRiskDisclaimer />} />
            <Route path="/thank-you/" element={<LazyThankYou />} />
            <Route path="*" element={<LazyNotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
