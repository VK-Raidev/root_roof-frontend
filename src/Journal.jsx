import { useCallback, useEffect, useRef, useState } from 'react';

export default function Blog() {
  const journalSectionRef = useRef(null);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [isClosing, setIsClosing] = useState(false);

  const openArticle = useCallback((card) => {
    const image = card.querySelector('img');
    const category = card.querySelector('.blog-body small');
    const title = card.querySelector('.blog-body h3');
    const description = card.querySelector('.blog-body p');

    setIsClosing(false);
    setSelectedArticle({
      image: image.getAttribute('src'),
      imageAlt: image.getAttribute('alt'),
      category: category.textContent,
      title: title.textContent,
      description: description.textContent,
    });
  }, []);

  const closePopup = useCallback(() => {
    if (!selectedArticle || isClosing) return;
    setIsClosing(true);
    window.setTimeout(() => {
      setSelectedArticle(null);
      setIsClosing(false);
    }, 260);
  }, [isClosing, selectedArticle]);

  useEffect(() => {
    const section = journalSectionRef.current;
    if (!section) return undefined;

    const onClick = (event) => {
      const card = event.target.closest('.blog-card');
      if (card) openArticle(card);
    };
    const onKeyDown = (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const card = event.target.closest('.blog-card');
      if (!card) return;
      event.preventDefault();
      openArticle(card);
    };

    section.addEventListener('click', onClick);
    section.addEventListener('keydown', onKeyDown);
    return () => {
      section.removeEventListener('click', onClick);
      section.removeEventListener('keydown', onKeyDown);
    };
  }, [openArticle]);

  useEffect(() => {
    if (!selectedArticle) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') closePopup();
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [closePopup, selectedArticle]);

  return (
    <>
    <section className="blog" id="journal" ref={journalSectionRef}>
  <div className="wrap">
    <div className="kicker">08 / From the Garden Journal</div>
    <h2 className="heading">Grow your know-how.</h2>
    <div className="blog-grid">
      <article className="blog-card" role="button" tabIndex={0}>
        <img src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=800&q=80" alt="Choosing plants for rooftop" />
        <div className="blog-body">
          <small>PLANT CARE</small>
          <h3>Choosing plants for your rooftop</h3>
          <p>Start with sunlight hours, wind exposure and how much care you can realistically give. Sun-loving vegetables and flowering plants need more light; leafy greens and some herbs handle partial shade better. Match plant height and water needs to your terrace conditions for healthier growth.</p>
        </div>
      </article>
      <article className="blog-card" role="button" tabIndex={0}>
        <img src="https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&w=800&q=80" alt="Growing vegetables in containers" />
        <div className="blog-body">
          <small>EDIBLE GARDEN</small>
          <h3>Grow vegetables in containers</h3>
          <p>Create a productive kitchen garden with the right containers and growing mix. Deep pots suit tomatoes and chillies; wide, shallow ones work well for leafy greens. Use a light, well-draining soil mix with compost and water consistently — containers dry out faster than ground beds.</p>
        </div>
      </article>
      <article className="blog-card" role="button" tabIndex={0}>
        <img src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80" alt="Making small terrace feel bigger" />
        <div className="blog-body">
          <small>GARDEN PLANNING</small>
          <h3>Make a small terrace feel bigger</h3>
          <p>Use vertical planting, clear pathways and flexible seating to maximise space. Keep taller plants toward the edges or corners, leave a usable central area, and choose multi-purpose furniture. Light-coloured planters and mirrors (where safe) can also open up the feel of a compact terrace.</p>
        </div>
      </article>
      <article className="blog-card" role="button" tabIndex={0}>
        <img src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=80" alt="Watering and drip irrigation tips" />
        <div className="blog-body">
          <small>WATERING</small>
          <h3>Smart watering for terrace gardens</h3>
          <p>Rooftop plants often need more frequent watering because of sun and wind. Water early morning or evening, aim at the soil, and consider drip irrigation for even moisture with less waste. Group plants with similar water needs and mulch the surface to reduce evaporation.</p>
        </div>
      </article>
      <article className="blog-card" role="button" tabIndex={0}>
        <img src="https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=800&q=80" alt="Vertical garden ideas" />
        <div className="blog-body">
          <small>SPACE SAVERS</small>
          <h3>Vertical gardens that actually work</h3>
          <p>Walls and railings are free growing space. Choose lightweight systems, secure them properly, and pick plants that suit vertical growing — trailing herbs, leafy greens, small flowers. Ensure the structure can take the weight when wet and that drainage does not damage walls below.</p>
        </div>
      </article>
      <article className="blog-card" role="button" tabIndex={0}>
        <img src="https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=800&q=80" alt="Seasonal terrace garden care" />
        <div className="blog-body">
          <small>SEASONAL CARE</small>
          <h3>Seasonal care for your terrace</h3>
          <p>Rotate crops and refresh soil between seasons. Protect tender plants from harsh summer sun and heavy monsoon rain with shade nets or temporary covers when needed. Prune regularly, watch for pests early, and adjust fertilising so plants stay strong through the year.</p>
        </div>
      </article>
    </div>
  </div>
</section>
      {selectedArticle && (
        <div
          className={`service-modal${isClosing ? ' closing' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label={selectedArticle.title}
          onClick={(event) => { if (event.target === event.currentTarget) closePopup(); }}
        >
          <div className="service-modal-panel journal-modal-panel">
            <button className="service-modal-close" type="button" onClick={closePopup} aria-label="Close journal article">×</button>
            <div className="service-modal-image">
              <img src={selectedArticle.image} alt={selectedArticle.imageAlt} />
            </div>
            <div className="service-modal-content journal-modal-content">
              <div className="service-modal-number">{selectedArticle.category}</div>
              <h3>{selectedArticle.title}</h3>
              <p className="journal-modal-description">{selectedArticle.description}</p>
            </div>
          </div>
        </div>
      )}
      </>
  );
}
