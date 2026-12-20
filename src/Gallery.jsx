import { useEffect, useState } from 'react';

const photos = [
  "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=85",
  "https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&w=800&q=85",
  "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=800&q=85",
  "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=800&q=85",
  "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=800&q=85",
  "https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=800&q=85",
  "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=800&q=85",
  "https://images.unsplash.com/photo-1515150144380-bca9f1650ed9?auto=format&fit=crop&w=800&q=85",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=85",
  "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=85",
  "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=85",
  "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=85",
  "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=800&q=85",
  "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=900&q=80"
];

export default function Gallery() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        if (selectedPhoto) setSelectedPhoto(null);
        else setIsOpen(false);
      }
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [isOpen, selectedPhoto]);

  return (
    <>
      <section id="gallery">
        <div className="wrap">
          <div className="kicker">07 / Gallery</div>
          <h2 className="heading">A little inspiration<br />for your rooftop.</h2>
          <div className="gallery-grid" id="galleryPreview">
            {photos.slice(0, 5).map((src, index) => (
              <button className="g-item" type="button" key={src + index} onClick={() => { setIsOpen(true); setSelectedPhoto(src); }} aria-label={`View terrace garden photo ${index + 1}`}>
                <img src={src} alt={`Terrace garden inspiration ${index + 1}`} loading="lazy" />
              </button>
            ))}
          </div>
          <div className="gallery-more-btn">
            <button className="btn" id="openGalleryBtn" type="button" onClick={() => setIsOpen(true)}>View More Photos {'\u2192'}</button>
          </div>
        </div>
      </section>
      {isOpen && (
        <div className="lightbox open" role="dialog" aria-modal="true" aria-label="Gallery" onClick={(event) => { if (event.target === event.currentTarget) { setIsOpen(false); setSelectedPhoto(null); } }}>
          <div className="lightbox-inner">
            <button className="lightbox-close" type="button" onClick={() => { setIsOpen(false); setSelectedPhoto(null); }} aria-label="Close">×</button>
            <h3>Terrace Garden Gallery</h3>
            <div className="lightbox-grid">
              {photos.map((src, index) => <img key={src + index} src={src} alt={`Terrace garden photo ${index + 1}`} loading="lazy" onClick={() => setSelectedPhoto(src)} />)}
            </div>
          </div>
          {selectedPhoto && <div className="lb-full open" role="dialog" aria-modal="true" aria-label="Full size photo" onClick={(event) => { if (event.target === event.currentTarget) setSelectedPhoto(null); }}>
            <button className="lb-full-close" type="button" onClick={() => setSelectedPhoto(null)} aria-label="Close full size photo">×</button>
            <img src={selectedPhoto} alt="Full size terrace garden" />
          </div>}
        </div>
      )}
    </>
  );
}
