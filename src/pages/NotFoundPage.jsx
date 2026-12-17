import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <section>
      <h2 className="section-title">404 – Page not found</h2>
      <p className="muted">The page you are looking for does not exist.</p>
      <Link to="/">Back to vendors</Link>
    </section>
  )
}

export default NotFoundPage
