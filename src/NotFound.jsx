import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="not-found">
      <div className="wrap">
        <div className="kicker">404 / Page not found</div>
        <h1 className="heading">This garden path ends here.</h1>
        <p className="sub">The page you are looking for may have moved.</p>
        <Link className="btn" to="/">Back to Home {'\u2192'}</Link>
      </div>
    </section>
  );
}
