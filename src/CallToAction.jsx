import { Link } from 'react-router-dom';

export default function CallToAction() {
  return (
    <section className="cta">
  <div className="wrap cta-inner">
    <h2>Ready to transform<br />your terrace?</h2>
    <Link to="/#contact" className="btn">Let’s Create Your Green Paradise →</Link>
  </div>
</section>
  );
}
