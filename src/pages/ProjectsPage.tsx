export default function ProjectsPage() {
  return (
    <div>
      <section className="section" style={{ backgroundColor: 'var(--primary-color)', color: 'white', padding: '60px 0', textAlign: 'center' }}>
        <div className="container">
          <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Projects & Gallery</h1>
          <p style={{ fontSize: '1.2rem' }}>A selection of our recent HVAC jobs</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Our Recent Work</h2>
          <div className="grid">
            <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
              <img src="https://images.unsplash.com/photo-1594916823330-863102d9dd56?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Chiller Compressor Replacement" style={{ width: '100%', height: '250px', objectFit: 'cover' }} />
              <div style={{ padding: '20px' }}>
                <h3>Chiller Compressor Replacement</h3>
                <p>Commercial high-capacity chiller overhaul.</p>
              </div>
            </div>
            <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
              <img src="https://images.unsplash.com/photo-1542013936693-884638332954?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="VRF System Installation" style={{ width: '100%', height: '250px', objectFit: 'cover' }} />
              <div style={{ padding: '20px' }}>
                <h3>VRF System Installation</h3>
                <p>Multi-zone VRF system for a new office complex.</p>
              </div>
            </div>
            <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
              <img src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Data Center Cooling Systems" style={{ width: '100%', height: '250px', objectFit: 'cover' }} />
              <div style={{ padding: '20px' }}>
                <h3>Data Center Cooling Systems</h3>
                <p>CRAC units installation with full BMS integration.</p>
              </div>
            </div>
            <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
              <img src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Commercial HVAC Maintenance" style={{ width: '100%', height: '250px', objectFit: 'cover' }} />
              <div style={{ padding: '20px' }}>
                <h3>Commercial HVAC Maintenance</h3>
                <p>Routine service for rooftop package units.</p>
              </div>
            </div>
          </div>
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
             <p style={{ fontStyle: 'italic', color: 'var(--text-light)' }}>More photos of our real jobs coming soon...</p>
          </div>
        </div>
      </section>
    </div>
  );
}
