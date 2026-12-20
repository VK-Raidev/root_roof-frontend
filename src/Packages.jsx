import { Link } from 'react-router-dom';

export default function Packages() {
  return (
    <section className="packages" id="packages">
  <div className="wrap">
    <div className="kicker">06 / Garden Packages</div>
    <h2 className="heading">A package for<br />every kind of green dream.</h2>
    <p className="sub">Choose the level that matches your terrace and goals. All packages are built around Terrace Garden Design & Installation — with clear differences in scope and extras.</p>
    <div className="package-grid">
      <div className="package">
        <small>STARTER</small>
        <h3>Basic</h3>
        <p>Ideal for compact terraces and a clean, simple start. Focused on layout, planting and the core installation process.</p>
        <ul>
          <li>Site understanding & basic layout planning</li>
          <li>Core installation process (planters, soil, planting)</li>
          <li>Starter plant selection (flowers / herbs / greens)</li>
          <li>Planters, pots or grow bags as needed</li>
          <li>Basic soil preparation & planting guidance</li>
          <li>Simple drainage considerations</li>
        </ul>
        <Link to="/#contact" className="btn">Enquire Now →</Link>
      </div>
      <div className="package featured">
        <small>MOST POPULAR</small>
        <h3>Premium</h3>
        <p>A balanced, complete garden with edible plants, flowers and practical upgrades — including drip irrigation.</p>
        <ul>
          <li>Everything in Basic, plus:</li>
          <li>Customised full garden layout</li>
          <li>Mixed plant selection (veg, flowers, herbs)</li>
          <li>Soil mix, plantation & decorative touches</li>
          <li><strong>Drip irrigation system</strong> for easy watering</li>
          <li>Better use of vertical / side spaces</li>
          <li>Stronger focus on looks + productivity</li>
        </ul>
        <Link to="/#contact" className="btn">Enquire Now →</Link>
      </div>
      <div className="package">
        <small>COMPLETE EXPERIENCE</small>
        <h3>Luxury</h3>
        <p>A statement rooftop retreat with premium detailing, comfort zones and structural care including rooftop damping.</p>
        <ul>
          <li>Everything in Premium, plus:</li>
          <li>Detailed space planning & zoning</li>
          <li>Luxury seating / lounge zone options</li>
          <li>Vertical garden features</li>
          <li>Lighting design options</li>
          <li><strong>Rooftop damping / waterproofing focus</strong></li>
          <li>Higher-end finishes and finishing details</li>
        </ul>
        <Link to="/#contact" className="btn">Enquire Now →</Link>
      </div>
    </div>
    <p className="package-note">Final scope and pricing are customised after a site assessment of your terrace, needs and budget.</p>
  </div>
</section>
  );
}
