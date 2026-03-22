import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MobileMenu } from '../shared/MobileMenu';
import { navLinks } from '../../data/navigation';

export const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <nav className="navbar" style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          zIndex: 200,
          background: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: '1px solid var(--border)',
          padding: '0 1.25rem',
          height: '60px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
      }}>
        <Link to="/" className="navbar-logo">
          <div className="navbar-logo-mark">F</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
            <span className="navbar-logo-name">FLAME WORLD</span>
            <span className="navbar-logo-sub">Limited</span>
          </div>
        </Link>

        <ul className="navbar-links">
          {navLinks.map(link => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={isActive(link.path) ? 'active' : ''}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <button
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Open menu"
          aria-expanded={menuOpen}
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>
      </nav>

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
};
