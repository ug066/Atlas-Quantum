import { useEffect } from 'react'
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
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features/" element={<Features />} />
          <Route path="/how-it-works/" element={<HowItWorks />} />
          <Route path="/ai-trading/" element={<AiTrading />} />
          <Route path="/contact/" element={<Contact />} />
          <Route path="/register/" element={<Register />} />
          <Route path="/faq/" element={<Faq />} />
          <Route path="/atlas-quantum-review/" element={<Review />} />
          <Route path="/privacy-policy/" element={<PrivacyPolicy />} />
          <Route path="/terms-and-conditions/" element={<Terms />} />
          <Route path="/risk-disclaimer/" element={<RiskDisclaimer />} />
          <Route path="/thank-you/" element={<ThankYou />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
