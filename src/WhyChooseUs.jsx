import { useEffect, useRef, useState } from 'react';

const whyChoosePoints = {
  'Customised designs': [
    'Planned for your exact space, sunlight, wind and how you want to use the terrace.',
    'Terrace dimensions and practical access shape a layout that fits your home.',
    'Planting zones are arranged around sun, shade and exposure to wind.',
    'Paths, seating and growing areas are balanced for comfortable everyday use.',
  ],
  'Affordable packages': [
    'Clear Basic, Premium and Luxury options so you can choose what fits your budget and goals.',
    'Compare package scopes to find the right balance of essentials and upgrades.',
    'Prioritise plants, planters and features that matter most to your garden.',
    'Final recommendations are tailored to your terrace and budget.',
  ],
  'Quality plants & materials': [
    'Carefully selected plants, soil mixes and planters suited to rooftop conditions.',
    'Plant choices account for local climate, sunlight and rooftop wind exposure.',
    'Lightweight, well-draining growing mixes help support healthy roots.',
    'Durable planters are matched to plant size and the available terrace space.',
  ],
  'Space-saving solutions': [
    'Vertical gardens, smart layouts and multi-use zones that work even on compact terraces.',
    'Walls and railings can add growing space when they are suitable and secure.',
    'Tiered planters make room for more greenery without crowding the floor.',
    'Clear paths and flexible zones keep a small terrace practical to use.',
  ],
  'Eco-friendly approach': [
    'Organic practices, efficient water use and sustainable choices wherever practical.',
    'Compost and natural growing methods support healthy soil and plants.',
    'Water-wise layouts and drip irrigation help reduce unnecessary water use.',
    'Pollinator-friendly plants and reusable materials encourage a greener space.',
  ],
  'Professional installation': [
    'Careful setup from layout to planting so the garden is ready and the terrace stays protected.',
    'Planters and growing zones are placed according to the agreed terrace layout.',
    'Drainage and waterproofing considerations help protect the rooftop.',
    'Plants are installed with suitable growing media and spacing for healthy establishment.',
  ],
  'Maintenance support': [
    'Guidance and optional care so your garden stays healthy through the seasons.',
    'Seasonal advice helps adjust watering and plant care as conditions change.',
    'Pruning, feeding and pest checks support steady, healthy growth.',
    'Practical troubleshooting helps you respond to common plant-care issues.',
  ],
  'Personal guidance': [
    'Clear advice on plants, watering and care tailored to your terrace and lifestyle.',
    'Get plant recommendations that match the light and conditions on your terrace.',
    'Simple watering and feeding guidance makes ongoing care easier.',
    'Seasonal tips help you adapt your garden as your needs or weather change.',
  ],
};

export default function WhyChooseUs() {
  const sectionRef = useRef(null);
  const [photos, setPhotos] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const selectedPhoto = selectedIndex === null ? null : photos[selectedIndex];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const showPhoto = (target) => {
      const card = target.closest('.why-card');
      const image = card?.querySelector('.why-card-img img');
      if (!image) return;
      const nextPhotos = Array.from(section.querySelectorAll('.why-card-img img'), (item) => {
        const itemCard = item.closest('.why-card');
        const title = itemCard?.querySelector('.why-card-body strong')?.textContent;
        return {
          src: item.src,
          alt: item.alt,
          title,
          points: whyChoosePoints[title] ?? [],
        };
      });
      setPhotos(nextPhotos);
      setSelectedIndex(nextPhotos.findIndex((item) => item.src === image.src && item.alt === image.alt));
    };
    const onClick = (event) => showPhoto(event.target);
    const onKeyDown = (event) => {
      if ((event.key === 'Enter' || event.key === ' ') && event.target.closest('.why-card')) {
        event.preventDefault();
        showPhoto(event.target);
      }
    };
    section.addEventListener('click', onClick);
    section.addEventListener('keydown', onKeyDown);
    return () => {
      section.removeEventListener('click', onClick);
      section.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!selectedPhoto) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedIndex(null);
      if (event.key === 'ArrowLeft') setSelectedIndex((index) => (index - 1 + photos.length) % photos.length);
      if (event.key === 'ArrowRight') setSelectedIndex((index) => (index + 1) % photos.length);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedPhoto, photos.length]);

  return (
    <>
    <section className="why" id="why" ref={sectionRef}>
  <div className="wrap">
    <div className="why-intro">
      <div className="kicker">05 / Why Choose Us?</div>
      <h2 className="heading">Thoughtful gardens.<br />Carefully delivered.</h2>
      <p className="sub">We combine practical design, quality materials and hands-on installation so your terrace garden looks good and works for real life.</p>
    </div>
    <div className="why-grid">
      <div className="why-card" role="button" tabIndex={0} aria-label="Customised designs">
        <div className="why-card-img">
          <img src="https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=500&q=80" alt="Custom garden design" />
        </div>
        <div className="why-card-body">
          <div className="diagram">📐</div>
          <strong>Customised designs</strong>
          <span>Planned for your exact space, sunlight, wind and how you want to use the terrace.</span>
          <span className="why-card-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </div>
      </div>
      <div className="why-card" role="button" tabIndex={0} aria-label="Affordable packages">
        <div className="why-card-img">
          <img src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=500&q=80" alt="Affordable packages" />
        </div>
        <div className="why-card-body">
          <div className="diagram">💰</div>
          <strong>Affordable packages</strong>
          <span>Clear Basic, Premium and Luxury options so you can choose what fits your budget and goals.</span>
          <span className="why-card-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </div>
      </div>
      <div className="why-card" role="button" tabIndex={0} aria-label="Quality plants and materials">
        <div className="why-card-img">
          <img src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=500&q=80" alt="Quality plants" />
        </div>
        <div className="why-card-body">
          <div className="diagram">🌱</div>
          <strong>Quality plants & materials</strong>
          <span>Carefully selected plants, soil mixes and planters suited to rooftop conditions.</span>
          <span className="why-card-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </div>
      </div>
      <div className="why-card" role="button" tabIndex={0} aria-label="Space-saving solutions">
        <div className="why-card-img">
          <img src="https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=500&q=80" alt="Space saving solutions" />
        </div>
        <div className="why-card-body">
          <div className="diagram">📦</div>
          <strong>Space-saving solutions</strong>
          <span>Vertical gardens, smart layouts and multi-use zones that work even on compact terraces.</span>
          <span className="why-card-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </div>
      </div>
      <div className="why-card" role="button" tabIndex={0} aria-label="Eco-friendly approach">
        <div className="why-card-img">
          <img src="https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&w=500&q=80" alt="Eco friendly approach" />
        </div>
        <div className="why-card-body">
          <div className="diagram">♻️</div>
          <strong>Eco-friendly approach</strong>
          <span>Organic practices, efficient water use and sustainable choices wherever practical.</span>
          <span className="why-card-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </div>
      </div>
      <div className="why-card" role="button" tabIndex={0} aria-label="Professional installation">
        <div className="why-card-img">
          <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=500&q=80" alt="Professional installation" />
        </div>
        <div className="why-card-body">
          <div className="diagram">🛠️</div>
          <strong>Professional installation</strong>
          <span>Careful setup from layout to planting so the garden is ready and the terrace stays protected.</span>
          <span className="why-card-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </div>
      </div>
      <div className="why-card" role="button" tabIndex={0} aria-label="Maintenance support">
        <div className="why-card-img">
          <img src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=500&q=80" alt="Maintenance support" />
        </div>
        <div className="why-card-body">
          <div className="diagram">🌿</div>
          <strong>Maintenance support</strong>
          <span>Guidance and optional care so your garden stays healthy through the seasons.</span>
          <span className="why-card-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </div>
      </div>
      <div className="why-card" role="button" tabIndex={0} aria-label="Personal guidance">
        <div className="why-card-img">
          <img src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=500&q=80" alt="Personal guidance" />
        </div>
        <div className="why-card-body">
          <div className="diagram">🤝</div>
          <strong>Personal guidance</strong>
          <span>Clear advice on plants, watering and care tailored to your terrace and lifestyle.</span>
          <span className="why-card-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  </div>
</section>
    {selectedPhoto && (
      <div className="why-photo-modal" role="dialog" aria-modal="true" aria-label={selectedPhoto.alt} onClick={(event) => { if (event.target === event.currentTarget) setSelectedIndex(null); }}>
        <div className="why-photo-panel">
          <button className="service-modal-close" type="button" onClick={() => setSelectedIndex(null)} aria-label="Close photo">×</button>
          <button className="photo-nav photo-nav-prev" type="button" onClick={() => setSelectedIndex((selectedIndex - 1 + photos.length) % photos.length)} aria-label="Previous photo">‹</button>
          <img key={selectedIndex} src={selectedPhoto.src} alt={selectedPhoto.alt} />
          <button className="photo-nav photo-nav-next" type="button" onClick={() => setSelectedIndex((selectedIndex + 1) % photos.length)} aria-label="Next photo">›</button>
          <div className="why-photo-content">
            <strong>{selectedPhoto.title}</strong>
            <ul className="why-photo-points">
              {selectedPhoto.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </div>
        </div>
      </div>
    )}
    </>
  );
}
