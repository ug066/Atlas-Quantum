import { Link } from 'react-router-dom'
import Container from './Container.jsx'

export default function PageHero({ crumb, title, lead, children }) {
  return (
    <section className="page-hero">
      <Container>
        <p className="breadcrumb">
          <Link to="/">Home</Link> / {crumb}
        </p>
        <h1>{title}</h1>
        {lead && <p className="hero-lead">{lead}</p>}
        {children}
      </Container>
    </section>
  )
}
