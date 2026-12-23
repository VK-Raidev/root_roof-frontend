import { useEffect, useRef, useState } from 'react';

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
      const nextPhotos = Array.from(section.querySelectorAll('.why-card-img img'), (item) => ({
        src: item.src,
        alt: item.alt,
        title: item.closest('.why-card')?.querySelector('.why-card-body strong')?.textContent,
        description: item.closest('.why-card')?.querySelector('.why-card-body > span')?.textContent,
      }));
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
            <p>{selectedPhoto.description}</p>
          </div>
        </div>
      </div>
    )}
    </>
  );
}
