export default function RequestServicePage() {
  return (
    <div>
      <section className="section" style={{ backgroundColor: 'var(--secondary-color)', color: 'white', padding: '60px 0', textAlign: 'center' }}>
        <div className="container">
          <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Book Your HVAC Service Today</h1>
          <p style={{ fontSize: '1.2rem' }}>Fill out the form below and we will contact you as soon as possible.</p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '600px' }}>
          <div style={{ background: '#f9f9f9', padding: '40px', borderRadius: '8px', border: '1px solid #ddd' }}>
            <form onSubmit={(e) => { e.preventDefault(); alert("Service request submitted successfully!"); }}>
              <div className="form-group">
                <label>Name</label>
                <input type="text" placeholder="Full Name" required />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input type="tel" placeholder="(555) 123-4567" required />
              </div>
              <div className="form-group">
                <label>Address</label>
                <input type="text" placeholder="Service Address" required />
              </div>
              <div className="form-group">
                <label>Service Needed</label>
                <select required>
                  <option value="">Select a service...</option>
                  <option value="residential">Residential AC Repair / Install</option>
                  <option value="commercial">Commercial HVAC Service</option>
                  <option value="vrf">VRF / VRV System</option>
                  <option value="chiller">Chiller & Cooling Tower</option>
                  <option value="datacenter">Data Center Cooling</option>
                  <option value="other">Other / Not Sure</option>
                </select>
              </div>
              <div className="form-group">
                <label>Preferred Time</label>
                <input type="text" placeholder="e.g., Morning, Afternoon, or Specific Date" required />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', fontSize: '1.1rem', marginTop: '10px' }}>Request Service</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
