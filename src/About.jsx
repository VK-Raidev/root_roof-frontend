import { Link } from 'react-router-dom';

export default function About() {
  return (
    <section id="about">
  <div className="wrap about-grid">
    <div className="about-img-wrap">
      <img src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=85" alt="Beautiful terrace garden with greenery and pathway" />
      <div className="about-badge">
        <span>🏡</span>
        Designed around your real rooftop
      </div>
    </div>
    <div className="about-copy">
      <div className="kicker">01 / About Terrace Gardening</div>
      <h2 className="heading">A greener world,<br />right above you.</h2>
      <p>We create <strong>modern and natural rooftop gardens</strong> that turn unused terrace space into a green paradise. Every project is planned around your space, sunlight, lifestyle and budget.</p>
      <p>From customised garden planning and professional installation to eco-friendly, sustainable solutions — we help you make the most of every corner.</p>
      <div className="check-list">
        <div className="check-item"><span className="check-icon">✓</span> Customised designs</div>
        <div className="check-item"><span className="check-icon">✓</span> Organic & eco-friendly</div>
        <div className="check-item"><span className="check-icon">✓</span> Space-efficient planning</div>
        <div className="check-item"><span className="check-icon">✓</span> Practical for real homes</div>
        <div className="check-item"><span className="check-icon">✓</span> Beautiful plant arrangements</div>
        <div className="check-item"><span className="check-icon">✓</span> Sustainable water management</div>
      </div>
      <Link to="/#contact" className="btn">Discuss Your Space →</Link>
    </div>
  </div>
</section>
  );
}
