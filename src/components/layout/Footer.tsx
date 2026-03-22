import { Link } from 'react-router-dom';
import { navLinks } from '../../data/navigation';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div>
            <Link to="/" className="footer-logo">
              <div className="footer-logo-mark">F</div>
              <span className="footer-logo-name">FLAME WORLD LIMITED</span>
            </Link>
            <p className="footer-tagline">
              UK wholesale supply for independent retailers —
              built on reliability, competitive pricing, and genuine service.
            </p>
            <a href="mailto:Sadikabrar38@gmail.com" className="footer-email">
              Sadikabrar38@gmail.com
            </a>
          </div>
          <div>
            <span className="footer-nav-label">Pages</span>
            <div className="footer-nav-links">
              {navLinks.map(link => (
                <Link key={link.path} to={link.path}>
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-legal">
            <p>FLAME WORLD LIMITED · Registered in England & Wales</p>
            <p>Company Number: 16901294</p>
          </div>
          <span className="footer-copyright">
            © {year} FLAME WORLD LIMITED. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
};
