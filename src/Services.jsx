import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const serviceIcons = {
  planning: <><circle cx="12" cy="12" r="8.5" /><path d="m12 3.5 2 8.5-8.5 2M12 12l5 5M12 12l4-4" /></>,
  setup: <><path d="m14 6 4-4 4 4-4 4M4 20l10-10M3 21l4-1 8-8-3-3-8 8z" /><path d="m13 7 4 4" /></>,
  plants: <><path d="M12 21v-9M12 15c-5 0-8-3-8-8 5 0 8 3 8 8ZM12 11c0-5 3-8 8-8 0 5-3 8-8 8ZM8 21h8" /></>,
  planters: <><path d="M5 10h14l-1.5 11h-11L5 10ZM3 7h18v3H3zM9 4h6" /><path d="M12 13v5" /></>,
  soil: <><path d="M20 4c-8 0-14 4-14 11a5 5 0 0 0 5 5c7 0 9-8 9-16Z" /><path d="M4 21c3-5 7-8 12-11" /></>,
  drainage: <><path d="M12 3s7 7.2 7 12a7 7 0 0 1-14 0c0-4.8 7-12 7-12Z" /><path d="M9 16a3 3 0 0 0 3 3" /></>,
  vertical: <><path d="M5 4h14v16H5zM9 4v16M15 4v16M5 9h14M5 15h14" /><path d="M2 8h3M2 13h3M2 18h3" /></>,
  lighting: <><circle cx="12" cy="11" r="4" /><path d="M12 2v2M12 18v2M3 11h2M19 11h2M5.6 4.6 7 6M17 16l1.4 1.4M18.4 4.6 17 6M7 16l-1.4 1.4M10 21h4M10 18h4" /></>,
  organic: <><path d="M20 4c-8 0-14 4-14 11a5 5 0 0 0 5 5c7 0 9-8 9-16Z" /><path d="M4 21c3-5 7-8 12-11M12 16l-1-4M15 13l-3-1" /></>,
  maintenance: <><path d="M20 7v5h-5M4 17v-5h5" /><path d="M5.5 9a7 7 0 0 1 12-2L20 12M4 12l2.5 5a7 7 0 0 0 12-2" /></>,
  irrigation: <><path d="M12 3s5 5.2 5 8.5a5 5 0 0 1-10 0C7 8.2 12 3 12 3Z" /><path d="M4 19h16M7 22h10" /></>,
  rainwater: <><path d="M7 17h10a4 4 0 0 0 0-8 6 6 0 0 0-11-1 4.5 4.5 0 0 0 1 9Z" /><path d="m9 19-1 2M13 19l-1 2M17 19l-1 2" /></>,
};

function ServiceIcon({ name }) {
  return (
    <span className="service-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {serviceIcons[name]}
      </svg>
    </span>
  );
}

export default function Services() {
  const [selectedService, setSelectedService] = useState(null);
  const [isClosing, setIsClosing] = useState(false);
  const servicesSectionRef = useRef(null);

  const closePopup = useCallback(() => {
    if (!selectedService || isClosing) return;
    setIsClosing(true);
    window.setTimeout(() => {
      setSelectedService(null);
      setIsClosing(false);
    }, 260);
  }, [isClosing, selectedService]);

  const openPopup = useCallback((card) => {
    setIsClosing(false);
    setSelectedService({
      image: card.querySelector('img')?.getAttribute('src'),
      imageAlt: card.querySelector('img')?.getAttribute('alt'),
      number: card.querySelector('.service-num')?.textContent,
      title: card.querySelector('h3')?.textContent,
      points: Array.from(card.querySelectorAll('.service-points li'), (item) => item.textContent),
      tag: card.querySelector('.included-tag')?.textContent,
      index: Array.from(servicesSectionRef.current.querySelectorAll('.service-card')).indexOf(card),
    });
  }, []);

  const navigateService = useCallback((direction) => {
    const cards = Array.from(servicesSectionRef.current?.querySelectorAll('.service-card') ?? []);
    if (!cards.length || !selectedService) return;
    const nextIndex = (selectedService.index + direction + cards.length) % cards.length;
    openPopup(cards[nextIndex]);
  }, [openPopup, selectedService]);

  const discussSpace = () => {
    setSelectedService(null);
    setIsClosing(false);
  };

  useEffect(() => {
    if (!selectedService) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') closePopup();
      if (event.key === 'ArrowLeft') navigateService(-1);
      if (event.key === 'ArrowRight') navigateService(1);
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [selectedService, closePopup, navigateService]);

  useEffect(() => {
    const section = servicesSectionRef.current;
    if (!section) return;
    const openFromCard = (event) => {
      if (event.target.closest('.service-details-btn')) return;
      const card = event.target.closest('.service-card');
      if (card) openPopup(card);
    };
    section.addEventListener('click', openFromCard);
    return () => section.removeEventListener('click', openFromCard);
  }, [openPopup]);

  return (
    <section className="services" id="services" ref={servicesSectionRef}>
  <div className="wrap">
    <div className="section-header">
      <div>
        <div className="kicker">02 / Our Services</div>
        <h2 className="heading">From first sketch<br />to flourishing garden.</h2>
      </div>
      <p className="sub">Everything below is part of our core offering — Terrace Garden Design & Installation. You get a complete solution, not separate add-ons.</p>
    </div>

    
    <div className="main-service-banner">
      <div className="banner-icon">🌿</div>
      <div>
        <h3>Service: Terrace Garden Design & Installation</h3>
        <p>All the services listed below are <strong>included within</strong> our Terrace Garden Design & Installation package. We plan, design, install and support your rooftop garden as one complete project — so you get everything coordinated, practical and ready to enjoy.</p>
      </div>
    </div>

    <div className="services-grid">

      <article className="service-card">
        <img src="https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=700&q=80" alt="Terrace garden design and planning" />
        <div className="service-body">
          <ServiceIcon name="planning" />
          <div className="service-num">1.1</div>
          <h3>Terrace Garden Design & Planning</h3>
          <ul className="service-points">
            <li>Custom layout based on terrace size & structure</li>
            <li>Sunlight, wind & lifestyle planning</li>
            <li>Clear zone plan for plants & seating</li>
          </ul>
          <span className="included-tag">Part of Service</span>
          <button className="service-details-btn" type="button" aria-label="Open service details" onClick={(event) => { event.stopPropagation(); openPopup(event.currentTarget.closest('.service-card')); }}>VIEW DETAILS <span aria-hidden="true">↗</span></button>
        </div>
      </article>

      <article className="service-card">
        <img src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=700&q=80" alt="Garden setup and installation" />
        <div className="service-body">
          <ServiceIcon name="setup" />
          <div className="service-num">1.2</div>
          <h3>Garden Setup & Installation</h3>
          <ul className="service-points">
            <li>Professional on-site installation</li>
            <li>Planters, beds & zones set in place</li>
            <li>Clean, ready-to-use finished garden</li>
          </ul>
          <span className="included-tag">Part of Service</span>
          <button className="service-details-btn" type="button" aria-label="Open service details" onClick={(event) => openPopup(event.currentTarget.closest('.service-card'))}>VIEW DETAILS <span aria-hidden="true">↗</span></button>
        </div>
      </article>

      <article className="service-card">
        <img src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=700&q=80" alt="Plant selection for terrace" />
        <div className="service-body">
          <ServiceIcon name="plants" />
          <div className="service-num">1.3</div>
          <h3>Plant Selection & Plantation</h3>
          <ul className="service-points">
            <li>Climate-suitable flowers, herbs & vegetables</li>
            <li>Fruit plants selected for rooftop conditions</li>
            <li>Proper spacing & plantation method</li>
          </ul>
          <span className="included-tag">Part of Service</span>
          <button className="service-details-btn" type="button" onClick={(event) => openPopup(event.currentTarget.closest('.service-card'))} aria-label="Open service details">VIEW DETAILS <span aria-hidden="true">↗</span></button>
        </div>
      </article>

      <article className="service-card">
        <img src="https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=700&q=80" alt="Pots, planters and grow bags" />
        <div className="service-body">
          <ServiceIcon name="planters" />
          <div className="service-num">1.4</div>
          <h3>Pots, Planters & Grow Bags</h3>
          <ul className="service-points">
            <li>Right size & type of planters for each plant</li>
            <li>Space-efficient arrangement on terrace</li>
            <li>Durable, practical container selection</li>
          </ul>
          <span className="included-tag">Part of Service</span>
          <button className="service-details-btn" type="button" onClick={(event) => openPopup(event.currentTarget.closest('.service-card'))} aria-label="Open service details">VIEW DETAILS <span aria-hidden="true">↗</span></button>
        </div>
      </article>

      <article className="service-card">
        <img src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=700&q=80" alt="Soil preparation and organic fertilisation" />
        <div className="service-body">
          <ServiceIcon name="soil" />
          <div className="service-num">1.5</div>
          <h3>Soil Preparation & Fertilization</h3>
          <ul className="service-points">
            <li>Growing media mixed with compost</li>
            <li>Natural nutrients for healthy roots</li>
            <li>Light, well-draining rooftop soil mix</li>
          </ul>
          <span className="included-tag">Part of Service</span>
          <button className="service-details-btn" type="button" onClick={(event) => openPopup(event.currentTarget.closest('.service-card'))} aria-label="Open service details">VIEW DETAILS <span aria-hidden="true">↗</span></button>
        </div>
      </article>

      <article className="service-card">
        <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80" alt="Waterproofing and drainage planning" />
        <div className="service-body">
          <ServiceIcon name="drainage" />
          <div className="service-num">1.6</div>
          <h3>Waterproofing & Drainage Planning</h3>
          <ul className="service-points">
            <li>Practical waterproofing considerations</li>
            <li>Drainage paths to protect structure</li>
            <li>Guidance to avoid water damage</li>
          </ul>
          <span className="included-tag">Part of Service</span>
          <button className="service-details-btn" type="button" onClick={(event) => openPopup(event.currentTarget.closest('.service-card'))} aria-label="Open service details">VIEW DETAILS <span aria-hidden="true">↗</span></button>
        </div>
      </article>

      <article className="service-card">
        <img src="https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=700&q=80" alt="Vertical and hanging gardens" />
        <div className="service-body">
          <ServiceIcon name="vertical" />
          <div className="service-num">1.7</div>
          <h3>Vertical & Hanging Gardens</h3>
          <ul className="service-points">
            <li>Wall & railing green solutions</li>
            <li>Space-saving vertical planting systems</li>
            <li>Lightweight, secure installations</li>
          </ul>
          <span className="included-tag">Part of Service</span>
          <button className="service-details-btn" type="button" onClick={(event) => openPopup(event.currentTarget.closest('.service-card'))} aria-label="Open service details">VIEW DETAILS <span aria-hidden="true">↗</span></button>
        </div>
      </article>

      <article className="service-card">
        <img src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=700&q=80" alt="Garden lighting and decorations" />
        <div className="service-body">
          <ServiceIcon name="lighting" />
          <div className="service-num">1.8</div>
          <h3>Garden Lighting & Decorations</h3>
          <ul className="service-points">
            <li>Warm, energy-efficient lighting ideas</li>
            <li>Decorative accents for evening use</li>
            <li>Safe placement around plants & paths</li>
          </ul>
          <span className="included-tag">Part of Service</span>
          <button className="service-details-btn" type="button" onClick={(event) => openPopup(event.currentTarget.closest('.service-card'))} aria-label="Open service details">VIEW DETAILS <span aria-hidden="true">↗</span></button>
        </div>
      </article>

      <article className="service-card">
        <img src="https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&w=700&q=80" alt="Organic gardening solutions" />
        <div className="service-body">
          <ServiceIcon name="organic" />
          <div className="service-num">1.9</div>
          <h3>Organic Gardening Solutions</h3>
          <ul className="service-points">
            <li>Natural growing practices</li>
            <li>Eco-friendly pest management guidance</li>
            <li>Safer options for home gardens</li>
          </ul>
          <span className="included-tag">Part of Service</span>
          <button className="service-details-btn" type="button" onClick={(event) => openPopup(event.currentTarget.closest('.service-card'))} aria-label="Open service details">VIEW DETAILS <span aria-hidden="true">↗</span></button>
        </div>
      </article>

      <article className="service-card">
        <img src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=700&q=80" alt="Garden maintenance and care" />
        <div className="service-body">
          <ServiceIcon name="maintenance" />
          <div className="service-num">1.10</div>
          <h3>Garden Maintenance & Care</h3>
          <ul className="service-points">
            <li>Ongoing care guidance for your plants</li>
            <li>Seasonal tips to keep garden healthy</li>
            <li>Support to maintain long-term results</li>
          </ul>
          <span className="included-tag">Part of Service</span>
          <button className="service-details-btn" type="button" onClick={(event) => openPopup(event.currentTarget.closest('.service-card'))} aria-label="Open service details">VIEW DETAILS <span aria-hidden="true">↗</span></button>
        </div>
      </article>

      <article className="service-card">
        <img src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=700&q=80" alt="Automatic drip irrigation system" />
        <div className="service-body">
          <ServiceIcon name="irrigation" />
          <div className="service-num">1.11</div>
          <h3>Automatic Drip Irrigation</h3>
          <ul className="service-points">
            <li>Smart watering layout for the terrace</li>
            <li>Efficient drip lines to reduce waste</li>
            <li>Consistent moisture for plant health</li>
          </ul>
          <span className="included-tag">Part of Service</span>
          <button className="service-details-btn" type="button" onClick={(event) => openPopup(event.currentTarget.closest('.service-card'))} aria-label="Open service details">VIEW DETAILS <span aria-hidden="true">↗</span></button>
        </div>
      </article>

      <article className="service-card">
        <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=700&q=80" alt="Rainwater harvesting options" />
        <div className="service-body">
          <ServiceIcon name="rainwater" />
          <div className="service-num">1.12</div>
          <h3>Rainwater Harvesting Options</h3>
          <ul className="service-points">
            <li>Practical collection ideas for terraces</li>
            <li>Ways to reuse rainwater for plants</li>
            <li>Sustainable water-use guidance</li>
          </ul>
          <span className="included-tag">Part of Service</span>
          <button className="service-details-btn" type="button" onClick={(event) => openPopup(event.currentTarget.closest('.service-card'))} aria-label="Open service details">VIEW DETAILS <span aria-hidden="true">↗</span></button>
        </div>
      </article>

    </div>
  </div>
  {selectedService && (
    <div className={`service-modal${isClosing ? ' closing' : ''}`} role="dialog" aria-modal="true" aria-label={selectedService.title} onClick={(event) => { if (event.target === event.currentTarget) closePopup(); }}>
      <div className="service-modal-panel">
        <button className="service-modal-close" type="button" onClick={closePopup} aria-label="Close service details">×</button>
        <button className="service-modal-nav service-modal-prev" type="button" onClick={() => navigateService(-1)} aria-label="Previous service">‹</button>
        <div className="service-modal-image">
          <img key={selectedService.index} src={selectedService.image} alt={selectedService.imageAlt} />
        </div>
        <button className="service-modal-nav service-modal-next" type="button" onClick={() => navigateService(1)} aria-label="Next service">›</button>
        <div className="service-modal-content">
          <div className="service-modal-number">{selectedService.number}</div>
          <h3>{selectedService.title}</h3>
          <ul className="service-modal-points">
            {selectedService.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
          <span className="included-tag">{selectedService.tag}</span>
          <Link className="service-modal-cta" to="/contact" onClick={discussSpace}>Discuss Your Space <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </div>
  )}
</section>
  );
}
