export default function AboutPage() {
  return (
    <div>
      <section className="section" style={{ backgroundColor: 'var(--primary-color)', color: 'white', padding: '60px 0', textAlign: 'center' }}>
        <div className="container">
          <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>About Us</h1>
          <p style={{ fontSize: '1.2rem' }}>Professional HVAC Service Provider in Los Angeles, CA</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.1rem', lineHeight: '1.8' }}>
            <p style={{ marginBottom: '20px' }}>
              <strong>United HVAC Solutions Inc.</strong> is a professional HVAC service provider based in Los Angeles, CA. With over 12 years of experience in the HVAC industry, we specialize in residential, commercial, and advanced cooling systems.
            </p>
            <p style={{ marginBottom: '20px' }}>
              Our expertise includes VRF/VRV systems, chillers, water source heat pumps, and data center cooling systems. We have worked on large-scale HVAC systems and critical environments where reliability and performance are essential.
            </p>
            <div style={{ background: '#f9f9f9', padding: '30px', borderRadius: '8px', borderLeft: '4px solid var(--secondary-color)', margin: '40px 0' }}>
              <h3 style={{ color: 'var(--primary-color)', marginBottom: '15px' }}>Our Mission</h3>
              <p style={{ fontSize: '1.2rem', fontStyle: 'italic' }}>
                👉 Provide honest, reliable, and high-quality HVAC services that customers can trust.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
