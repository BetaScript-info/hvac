import { Link } from 'react-router-dom';
import { Wrench, Settings, Fan, Server, CheckCircle2 } from 'lucide-react';

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Reliable HVAC Solutions You Can Trust</h1>
          <p>12+ Years of Experience in Residential & Commercial HVAC | VRF • Chillers • Data Centers</p>
          <div className="hero-buttons">
            <a href="tel:5551234567" className="btn btn-primary">📞 Call Now for Fast Service</a>
            <Link to="/request-service" className="btn btn-secondary">📩 Request a Service Today</Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section" style={{ backgroundColor: '#f9f9f9' }}>
        <div className="container" style={{ display: 'flex', gap: '40px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 400px' }}>
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '20px' }}>About United HVAC Solutions</h2>
            <p style={{ marginBottom: '15px', fontSize: '1.1rem' }}>
              At United HVAC Solutions Inc., we provide professional HVAC services with over 12 years of industry experience. From residential AC repair to complex commercial systems like VRF and chillers, we deliver reliable, efficient, and high-quality solutions.
            </p>
            <Link to="/about" className="btn btn-primary">Learn More About Us</Link>
          </div>
          <div style={{ flex: '1 1 400px' }}>
            <img src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="HVAC Technician" style={{ width: '100%', borderRadius: '8px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }} />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <div className="grid">
            <div className="card">
              <Wrench size={48} className="card-icon" />
              <h3>AC Repair & Installation</h3>
              <p>Complete residential and commercial AC solutions.</p>
            </div>
            <div className="card">
              <Settings size={48} className="card-icon" />
              <h3>Heating Systems</h3>
              <p>Furnace and heat pump service and repair.</p>
            </div>
            <div className="card">
              <Fan size={48} className="card-icon" />
              <h3>VRF / VRV Systems</h3>
              <p>Daikin, Carrier, and Samsung system expertise.</p>
            </div>
            <div className="card">
              <Server size={48} className="card-icon" />
              <h3>Data Center Cooling</h3>
              <p>CRAC/CRAH systems and precision cooling.</p>
            </div>
          </div>
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
             <Link to="/services" className="btn btn-primary">View All Services</Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section" style={{ backgroundColor: '#0d47a1', color: 'white' }}>
        <div className="container">
          <h2 className="section-title" style={{ color: 'white' }}>Why Choose Us</h2>
          <div className="grid">
            <div className="card" style={{ background: 'transparent', border: 'none', color: 'white', boxShadow: 'none' }}>
              <CheckCircle2 size={48} style={{ color: '#d32f2f', marginBottom: '20px' }} />
              <h3>12+ Years of Experience</h3>
              <p>Decades of combined knowledge in the industry.</p>
            </div>
            <div className="card" style={{ background: 'transparent', border: 'none', color: 'white', boxShadow: 'none' }}>
              <CheckCircle2 size={48} style={{ color: '#d32f2f', marginBottom: '20px' }} />
              <h3>Fast & Reliable Service</h3>
              <p>We show up on time and get the job done right.</p>
            </div>
            <div className="card" style={{ background: 'transparent', border: 'none', color: 'white', boxShadow: 'none' }}>
              <CheckCircle2 size={48} style={{ color: '#d32f2f', marginBottom: '20px' }} />
              <h3>Advanced Diagnostics</h3>
              <p>State-of-the-art tools for accurate problem-solving.</p>
            </div>
            <div className="card" style={{ background: 'transparent', border: 'none', color: 'white', boxShadow: 'none' }}>
              <CheckCircle2 size={48} style={{ color: '#d32f2f', marginBottom: '20px' }} />
              <h3>Honest Pricing</h3>
              <p>Upfront estimates with no hidden fees.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
