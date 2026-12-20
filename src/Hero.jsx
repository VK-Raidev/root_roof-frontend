import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="hero" id="home">
  <div className="wrap">
    <div className="hero-content">
      <div className="eyebrow">Terrace Garden Design · Installation · Care</div>
      <h1>Your rooftop,<br />your <em>green paradise.</em></h1>
      <p>Transform unused terrace space into a beautiful, productive and peaceful garden. From natural design to complete installation — we bring your green vision to life.</p>
      <div className="hero-actions">
        <Link to="/#contact" className="btn">Let’s Transform Your Terrace →</Link>
        <Link to="/#services" className="btn btn-outline">Explore Services</Link>
      </div>
    </div>
  </div>
</section>
  );
}
