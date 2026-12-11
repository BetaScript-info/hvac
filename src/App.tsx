import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Snowflake, Flame } from 'lucide-react';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ProjectsPage from './pages/ProjectsPage';
import ContactPage from './pages/ContactPage';
import RequestServicePage from './pages/RequestServicePage';

function App() {
  const location = useLocation();

  return (
    <>
      <div className="emergency-banner">
        🚨 24/7 Emergency HVAC Service Available — Call (555) 123-4567
      </div>
      <header className="header">
        <div className="container">
          <Link to="/" className="logo">
            <Snowflake className="card-icon" style={{ margin: 0 }} size={28} />
            <Flame color="var(--secondary-color)" size={28} style={{ marginLeft: -10 }} />
            <span style={{color: 'var(--primary-color)', marginLeft: 10}}>United HVAC</span> <span>Solutions</span>
          </Link>
          <nav>
            <ul className="nav-links">
              <li><Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link></li>
              <li><Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>About</Link></li>
              <li><Link to="/services" className={location.pathname === '/services' ? 'active' : ''}>Services</Link></li>
              <li><Link to="/projects" className={location.pathname === '/projects' ? 'active' : ''}>Projects</Link></li>
              <li><Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''}>Contact</Link></li>
            </ul>
          </nav>
          <Link to="/request-service" className="btn btn-secondary">Request Service</Link>
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/request-service" element={<RequestServicePage />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} United HVAC Solutions Inc. All rights reserved.</p>
          <p>Reliable Comfort Solutions | Cooling & Heating Experts You Can Trust</p>
          <p>
            Made by{' '}
            <a href="https://betascript.online" target="_blank" rel="noopener" style={{ color: 'inherit', textDecoration: 'underline' }}>
              BetaScript LLC
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;
