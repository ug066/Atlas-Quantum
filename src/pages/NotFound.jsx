import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta.js'
import Container from '../components/Container.jsx'

export default function NotFound() {
  usePageMeta({
    title: 'Page Not Found | Atlas Quantum',
    description:
      'The page you are looking for does not exist. Head back to the Atlas Quantum homepage and keep exploring.',
  })

  return (
    <section className="section">
      <Container>
        <div className="notfound">
          <div className="notfound-code">404</div>
          <h1>Page Not Found</h1>
          <p>
            The page you are looking for does not exist or has been moved. Head back to the
            homepage and keep exploring.
          </p>
          <Link to="/" className="btn btn-dark btn-lg">
            Back To Home
          </Link>
        </div>
      </Container>
    </section>
  )
}
