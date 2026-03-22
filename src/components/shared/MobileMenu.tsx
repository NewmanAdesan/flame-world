import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { navLinks } from '../../data/navigation';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <div className={`mobile-menu ${isOpen ? 'open' : ''}`} aria-hidden={!isOpen}>
      <div className="mobile-menu-badge">
        <div className="mobile-menu-badge-dot" />
        <span className="mobile-menu-badge-text">FLAME WORLD LIMITED</span>
      </div>

      <nav className="mobile-menu-links">
        {navLinks.map(link => (
          <Link
            key={link.path}
            to={link.path}
            className="mobile-menu-link"
            onClick={onClose}
          >
            {link.name}
            <span className="mobile-menu-arrow">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2.5 6h7M6.5 3l3 3-3 3" stroke="#f97316" strokeWidth="1.5"
                  strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </Link>
        ))}
      </nav>

      <div className="mobile-menu-cta">
        <a
          href="mailto:Sadikabrar38@gmail.com?subject=Trade%20Account%20Enquiry"
          className="mobile-cta-btn mobile-cta-primary"
          onClick={onClose}
        >
          Open a Trade Account
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2.5 7h9M7.5 3.5l4 3.5-4 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
        <a
          href="mailto:Sadikabrar38@gmail.com?subject=General%20Enquiry"
          className="mobile-cta-btn mobile-cta-secondary"
          onClick={onClose}
        >
          Contact Our Team
        </a>
      </div>
    </div>
  );
};
