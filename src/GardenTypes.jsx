import { useCallback, useEffect, useState } from 'react';

const gardenTypes = [
  {
    title: 'Vegetable Garden',
    image: 'https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&w=700&q=85',
    imageAlt: 'Vegetable garden on terrace',
    highlights: ['Fresh seasonal harvests'],
    points: [
      'Plan seasonal crops for a steady supply of homegrown produce.',
      'Use lightweight, well-draining soil mixes for healthy rooftop roots.',
      'Group plants by sunlight and watering needs for simpler care.',
    ],
    examples: 'Tomatoes, spinach, chillies and okra',
    bestFor: 'Sunny terraces and households that want a regular homegrown harvest.',
  },
  {
    title: 'Fruit Garden',
    image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=700&q=85',
    imageAlt: 'Fruit plants and trees',
    highlights: ['Compact fruiting plants'],
    points: [
      'Choose dwarf and container-friendly varieties suited to your terrace.',
      'Give fruiting plants enough sun, root space and seasonal feeding.',
      'Arrange heavier containers where the terrace structure allows.',
    ],
    examples: 'Dwarf lemon, guava, pomegranate and figs',
    bestFor: 'Gardeners with a sunny terrace who enjoy caring for plants over time.',
  },
  {
    title: 'Flower Garden',
    image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=700&q=85',
    imageAlt: 'Colourful flower garden',
    highlights: ['Colour through the seasons'],
    points: [
      'Layer flowering plants by height, colour and blooming season.',
      'Combine annuals and perennials for changing colour with less replanting.',
      'Include nectar-rich varieties to welcome bees and butterflies.',
    ],
    examples: 'Marigolds, roses, jasmine and seasonal petunias',
    bestFor: 'Anyone looking to add colour, fragrance and pollinator-friendly planting.',
  },
  {
    title: 'Herbal & Medicinal',
    image: 'https://images.unsplash.com/photo-1515150144380-bca9f1650ed9?auto=format&fit=crop&w=700&q=85',
    imageAlt: 'Herbal and medicinal plants',
    highlights: ['Fresh herbs close at hand'],
    points: [
      'Group useful herbs in easy-to-reach containers.',
      'Choose plants that suit local light and seasonal conditions.',
      'Keep harvesting simple with clear labels and accessible placement.',
    ],
    examples: 'Tulsi, mint, aloe vera and curry leaves',
    bestFor: 'Homes that want fresh culinary herbs and familiar everyday plants.',
  },
  {
    title: 'Kitchen Garden',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=700&q=85',
    imageAlt: 'Kitchen garden setup',
    highlights: ['Everyday herbs and greens'],
    points: [
      'Keep frequently used herbs and greens within easy reach.',
      'Plan quick-growing crops in small, manageable containers.',
      'Rotate seasonal planting to make productive use of the space.',
    ],
    examples: 'Coriander, basil, lettuce and spring onions',
    bestFor: 'Home cooks who want convenient, fresh ingredients close to the kitchen.',
  },
  {
    title: 'Vertical Garden',
    image: 'https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=700&q=85',
    imageAlt: 'Vertical green wall',
    highlights: ['Make use of walls and railings'],
    points: [
      'Use modular systems to bring planting onto suitable walls and railings.',
      'Select lightweight planters and secure fixings for rooftop conditions.',
      'Arrange plants to suit the available light and watering access.',
    ],
    examples: 'Trailing pothos, ferns, herbs and compact leafy plants',
    bestFor: 'Compact terraces with suitable wall or railing space to grow upward.',
  },
  {
    title: 'Luxury Terrace Garden',
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=700&q=85',
    imageAlt: 'Luxury terrace garden',
    highlights: ['A refined outdoor retreat'],
    points: [
      'Bring planting, seating and circulation together in a considered layout.',
      'Use layered greenery, statement planters and coordinated finishes.',
      'Add practical lighting and comfort features for evening use.',
    ],
    examples: 'Lounge seating, feature planters, layered foliage and warm lighting',
    bestFor: 'Those who want their terrace to work as a comfortable place to relax and host.',
  },
  {
    title: 'Minimalist Green Garden',
    image: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=700&q=85',
    imageAlt: 'Minimalist green garden',
    highlights: ['A calm, uncluttered layout'],
    points: [
      'Use a restrained plant palette and repeat forms for a calm look.',
      'Keep clear paths and open space around a few considered planters.',
      'Choose hardy plants and simple care routines for an easy-going garden.',
    ],
    examples: 'Succulents, ornamental grasses and compact foliage plants',
    bestFor: 'Smaller terraces or anyone who prefers a clean look and straightforward upkeep.',
  },
];

export default function GardenTypes() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [isClosing, setIsClosing] = useState(false);
  const selectedGarden = selectedIndex === null ? null : gardenTypes[selectedIndex];

  const closePopup = useCallback(() => {
    if (selectedIndex === null || isClosing) return;
    setIsClosing(true);
    window.setTimeout(() => {
      setSelectedIndex(null);
      setIsClosing(false);
    }, 260);
  }, [isClosing, selectedIndex]);

  const navigateGarden = useCallback((direction) => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + direction + gardenTypes.length) % gardenTypes.length);
  }, [selectedIndex]);

  useEffect(() => {
    if (!selectedGarden) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const closeOnKey = (event) => {
      if (event.key === 'Escape') closePopup();
      if (event.key === 'ArrowLeft') navigateGarden(-1);
      if (event.key === 'ArrowRight') navigateGarden(1);
    };
    document.addEventListener('keydown', closeOnKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', closeOnKey);
    };
  }, [closePopup, navigateGarden, selectedGarden]);

  return (
    <section className="types" id="types">
      <div className="wrap">
        <div className="kicker">03 / Types of Gardens</div>
        <h2 className="heading">Choose the garden<br />that feels like you.</h2>
        <div className="type-grid">
          {gardenTypes.map((garden, index) => (
            <article
              className="type-card"
              key={garden.title}
              role="button"
              tabIndex={0}
              aria-label={`View details for ${garden.title}`}
              onClick={() => { setIsClosing(false); setSelectedIndex(index); }}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setIsClosing(false);
                  setSelectedIndex(index);
                }
              }}
            >
              <img src={garden.image} alt={garden.imageAlt} loading="lazy" />
              <div className="type-card-content">
                <span>{garden.title}</span>
                <ul className="type-card-highlights">
                  {garden.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
                <span className="type-card-open-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
      {selectedGarden && (
        <div
          className={`service-modal${isClosing ? ' closing' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label={selectedGarden.title}
          onClick={(event) => { if (event.target === event.currentTarget) closePopup(); }}
        >
          <div className="service-modal-panel">
            <button className="service-modal-close" type="button" onClick={closePopup} aria-label="Close garden details">×</button>
            <button className="service-modal-nav service-modal-prev" type="button" onClick={() => navigateGarden(-1)} aria-label="Previous garden type">‹</button>
            <div className="service-modal-image">
              <img key={selectedGarden.title} src={selectedGarden.image} alt={selectedGarden.imageAlt} />
            </div>
            <button className="service-modal-nav service-modal-next" type="button" onClick={() => navigateGarden(1)} aria-label="Next garden type">›</button>
            <div className="service-modal-content">
              <div className="service-modal-number">GARDEN TYPE {String(selectedIndex + 1).padStart(2, '0')}</div>
              <h3>{selectedGarden.title}</h3>
              <ul className="service-modal-points">
                {selectedGarden.points.map((point) => <li key={point}>{point}</li>)}
                <li>Examples: {selectedGarden.examples}</li>
              </ul>
              <div className="garden-modal-best">
                <strong>Best suited for</strong>
                <p>{selectedGarden.bestFor}</p>
              </div>
              <a className="service-modal-cta" href="#contact" onClick={() => { setSelectedIndex(null); setIsClosing(false); }}>
                Discuss Your Garden <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
