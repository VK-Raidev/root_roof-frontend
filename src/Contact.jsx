import { contactInfo } from './config';

export default function Contact() {
  function handleSubmit(event) {
    event.preventDefault();
    if (!contactInfo.whatsapp && !contactInfo.email) {
      return;
    }

    const data = new FormData(event.currentTarget);
    const phoneInput = event.currentTarget.elements.phone;
    const phone = data.get('phone').trim();
    const phoneDigits = phone.replace(/\D/g, '');

    if (!/^[+0-9().\s-]+$/.test(phone) || phoneDigits.length < 7 || phoneDigits.length > 15) {
      phoneInput.setCustomValidity('Enter a valid phone number with 7 to 15 digits.');
      phoneInput.reportValidity();
      return;
    }

    phoneInput.setCustomValidity('');
    const subject = 'Terrace garden enquiry: ' + data.get('service');
    const enquiry =
      'Name: ' + data.get('name') + '\n' +
      'Phone: ' + phone + '\n' +
      'Email: ' + data.get('email') + '\n' +
      'Service: ' + data.get('service') + '\n\n' +
      data.get('message');

    if (contactInfo.whatsapp) {
      const text = encodeURIComponent(subject + '\n\n' + enquiry);
      window.location.href = `https://wa.me/${contactInfo.whatsapp}?text=${text}`;
    } else if (contactInfo.email) {
      const encodedSubject = encodeURIComponent(subject);
      const body = encodeURIComponent(enquiry);
      window.location.href = `mailto:${contactInfo.email}?subject=${encodedSubject}&body=${body}`;
    }
  }

  return (
    <section id="contact">
  <div className="wrap contact-grid">
    <div className="contact-copy">
      <div className="kicker">09 / Contact Us</div>
      <h2 className="heading">Let’s create a rooftop<br />you’ll love.</h2>
      <p>Tell us about your terrace and the garden you imagine. We’ll help you take the first step towards a greener home.</p>
      
      <div className="contact-details">
        {contactInfo.phone && <a className="detail" href={`tel:${contactInfo.phone}`}><div className="detail-icon">📞</div> {contactInfo.phone}</a>}
        {contactInfo.email && <a className="detail" href={`mailto:${contactInfo.email}`}><div className="detail-icon">✉️</div> {contactInfo.email}</a>}
        {contactInfo.city && <div className="detail"><div className="detail-icon">📍</div> {contactInfo.city}</div>}
        {contactInfo.whatsapp && <a className="detail" href={`https://wa.me/${contactInfo.whatsapp}`} target="_blank" rel="noopener noreferrer"><div className="detail-icon">💬</div> WhatsApp enquiries</a>}
      </div>

      {(contactInfo.whatsapp || contactInfo.instagramUrl || contactInfo.twitterUrl || contactInfo.telegramUrl || contactInfo.facebookUrl || contactInfo.youtubeUrl) && <>
      <div className="social-title">Connect with us</div>
      <div className="social-links">
        {contactInfo.whatsapp && <a href={`https://wa.me/${contactInfo.whatsapp}`} className="social-btn whatsapp" target="_blank" rel="noopener noreferrer" title="WhatsApp" aria-label="WhatsApp">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        </a>}
        {contactInfo.instagramUrl && <a href={contactInfo.instagramUrl} className="social-btn instagram" target="_blank" rel="noopener noreferrer" title="Instagram" aria-label="Instagram">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
        </a>}
        {contactInfo.twitterUrl && <a href={contactInfo.twitterUrl} className="social-btn twitter" target="_blank" rel="noopener noreferrer" title="Twitter / X" aria-label="Twitter">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.727-8.831L1.508 2.25h7.92l4.255 5.699L18.244 2.25zM17.083 19.77h1.833L7.084 4.126H5.117L17.083 19.77z"/></svg>
        </a>}
        {contactInfo.telegramUrl && <a href={contactInfo.telegramUrl} className="social-btn telegram" target="_blank" rel="noopener noreferrer" title="Telegram" aria-label="Telegram">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.15 1.568-.769 5.297-1.087 7.03-.134.731-.4 1.024-.66 1.049-.558.052-1.036-.37-1.608-.722-1.956-1.177-3.07-1.91-4.967-3.062-.757-.466-1.337-.7-.916-1.166.28-.31 3.671-3.367 3.986-3.66.13-.12.23-.18.33-.15.25.07.41.37.29.68-.13.32-1.99 1.94-2.23 2.17-.18.17-.27.27-.08.48.19.22.85.79 1.46 1.28.78.63 1.36 1.07 1.57 1.25.18.16.3.13.45-.04.19-.22 2.24-2.05 2.4-2.23.16-.18.32-.15.47-.09z"/></svg>
        </a>}
        {contactInfo.facebookUrl && <a href={contactInfo.facebookUrl} className="social-btn facebook" target="_blank" rel="noopener noreferrer" title="Facebook" aria-label="Facebook">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
        </a>}
        {contactInfo.youtubeUrl && <a href={contactInfo.youtubeUrl} className="social-btn youtube" target="_blank" rel="noopener noreferrer" title="YouTube" aria-label="YouTube">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
        </a>}
      </div>
      </>}
    </div>

    <form onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" placeholder="Full name" required />
      </div>
      <div className="field">
        <label htmlFor="phone">Phone / WhatsApp</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          onChange={(event) => event.currentTarget.setCustomValidity('')}
          required
        />
      </div>
      <div className="field full">
        <label htmlFor="email">Email address</label>
        <input id="email" name="email" type="email" placeholder="you@example.com" />
      </div>
      <div className="field full">
        <label htmlFor="service">What do you need?</label>
        <select id="service" name="service">
          <option>Terrace garden design</option>
          <option>Garden setup and installation</option>
          <option>Plants, pots and planters</option>
          <option>Organic vegetable garden</option>
          <option>Maintenance and care</option>
          <option>Basic / Premium / Luxury package</option>
        </select>
      </div>
      <div className="field full">
        <label htmlFor="message">Tell us about your terrace</label>
        <textarea id="message" name="message" placeholder="Approximate terrace size, location, ideas or questions..." required></textarea>
      </div>
      <div className="field full">
        <button className="btn" type="submit" disabled={!contactInfo.whatsapp && !contactInfo.email}>Send Enquiry →</button>
      </div>
      {!contactInfo.whatsapp && !contactInfo.email && (
        <p className="form-note" role="status">The enquiry form is unavailable until a WhatsApp number or email address is configured.</p>
      )}
    </form>
  </div>
</section>
  );
}
