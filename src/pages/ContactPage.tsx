import { MapPin, Phone, Mail } from 'lucide-react';

export default function ContactPage() {
  return (
    <div>
      <section className="section" style={{ backgroundColor: 'var(--primary-color)', color: 'white', padding: '60px 0', textAlign: 'center' }}>
        <div className="container">
          <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Contact Us</h1>
          <p style={{ fontSize: '1.2rem' }}>We're here to help with all your HVAC needs</p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
          
          <div style={{ flex: '1 1 400px' }}>
            <h2>Get In Touch</h2>
            <p style={{ marginBottom: '30px' }}>Need HVAC service? Contact us today for fast and reliable service.</p>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
              <MapPin size={32} color="var(--secondary-color)" />
              <div>
                <strong>Location</strong>
                <p>Los Angeles, CA</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
              <Phone size={32} color="var(--secondary-color)" />
              <div>
                <strong>Phone</strong>
                <p><a href="tel:5551234567">(555) 123-4567</a></p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
              <Mail size={32} color="var(--secondary-color)" />
              <div>
                <strong>Email</strong>
                <p><a href="mailto:info@unitedhvacsolutions.com">info@unitedhvacsolutions.com</a></p>
              </div>
            </div>
          </div>

          <div style={{ flex: '1 1 400px', background: '#f9f9f9', padding: '30px', borderRadius: '8px' }}>
            <h3>Send a Message</h3>
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label>Name</label>
                <input type="text" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="Your Email" required />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea rows={4} placeholder="How can we help?" required></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
            </form>
          </div>

        </div>
      </section>
    </div>
  );
}
