import { Home, Building2, Wind, Droplets, Server } from 'lucide-react';

export default function ServicesPage() {
  return (
    <div>
      <section className="section" style={{ backgroundColor: 'var(--primary-color)', color: 'white', padding: '60px 0', textAlign: 'center' }}>
        <div className="container">
          <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Our Services</h1>
          <p style={{ fontSize: '1.2rem' }}>Comprehensive HVAC Solutions for Every Need</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid">
            {/* Residential */}
            <div className="card" style={{ textAlign: 'left' }}>
              <Home size={40} className="card-icon" />
              <h3>Residential HVAC Services</h3>
              <p style={{ marginBottom: '15px', color: 'var(--text-light)' }}>We provide complete residential HVAC solutions including:</p>
              <ul style={{ paddingLeft: '20px', color: 'var(--text-color)' }}>
                <li>AC repair and installation</li>
                <li>Heat pump service</li>
                <li>Furnace repair</li>
                <li>Maintenance and filter replacement</li>
              </ul>
            </div>

            {/* Commercial */}
            <div className="card" style={{ textAlign: 'left' }}>
              <Building2 size={40} className="card-icon" />
              <h3>Commercial HVAC Services</h3>
              <p style={{ marginBottom: '15px', color: 'var(--text-light)' }}>We handle all types of commercial systems:</p>
              <ul style={{ paddingLeft: '20px', color: 'var(--text-color)' }}>
                <li>Package units</li>
                <li>Split systems</li>
                <li>Preventive maintenance</li>
                <li>System diagnostics and repair</li>
              </ul>
            </div>

            {/* VRF/VRV */}
            <div className="card" style={{ textAlign: 'left' }}>
              <Wind size={40} className="card-icon" />
              <h3>VRF / VRV Systems</h3>
              <p style={{ marginBottom: '15px', color: 'var(--text-light)' }}>We provide installation, troubleshooting, and repair for advanced VRF systems. Expert service for:</p>
              <ul style={{ paddingLeft: '20px', color: 'var(--text-color)' }}>
                <li>Daikin</li>
                <li>Carrier</li>
                <li>Samsung</li>
              </ul>
            </div>

            {/* Chillers */}
            <div className="card" style={{ textAlign: 'left' }}>
              <Droplets size={40} className="card-icon" />
              <h3>Chiller & Cooling Systems</h3>
              <p style={{ marginBottom: '15px', color: 'var(--text-light)' }}>Specialized cooling solutions for large facilities:</p>
              <ul style={{ paddingLeft: '20px', color: 'var(--text-color)' }}>
                <li>Air-cooled chillers</li>
                <li>Water-cooled chillers</li>
                <li>Cooling towers</li>
                <li>Pump systems</li>
              </ul>
            </div>

            {/* Data Center */}
            <div className="card" style={{ textAlign: 'left' }}>
              <Server size={40} className="card-icon" />
              <h3>Data Center Cooling</h3>
              <p style={{ marginBottom: '15px', color: 'var(--text-light)' }}>Mission-critical cooling for IT infrastructure:</p>
              <ul style={{ paddingLeft: '20px', color: 'var(--text-color)' }}>
                <li>CRAC / CRAH systems</li>
                <li>Precision cooling</li>
                <li>BMS monitoring and diagnostics</li>
              </ul>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
