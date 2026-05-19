import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Define footer columns data inside the component
  const FOOTER_COLS = [
    {
      heading: 'Shop',
      links: ['New Arrivals', 'Bestsellers', 'Limited Edition', 'Gift Sets', 'Discovery Kits'],
    },
    {
      heading: 'Company',
      links: ['Our Story', 'Sustainability', 'Press', 'Careers', 'Blog'],
    },
    {
      heading: 'Support',
      links: ['Track Order', 'Returns', 'FAQ', 'Contact Us', 'Store Locator'],
    },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          {/* Brand Column */}
          <div className="footer__brand">
            <p className="footer__logo">
              SCENTORA<span>LUXE</span>
            </p>
            <p className="footer__desc">
              Luxury fragrances handcrafted from the world's rarest botanicals.
              Each bottle is a story waiting to be worn.
            </p>
            <div className="footer__socials">
              <a href="#" className="social-btn" aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="5" />
                  <line x1="17" y1="7" x2="17.01" y2="7" />
                </svg>
              </a>
              <a href="#" className="social-btn" aria-label="Facebook">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="#" className="social-btn" aria-label="Twitter">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                </svg>
              </a>
              <a href="#" className="social-btn" aria-label="Pinterest">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M8 20.88a9 9 0 0 1-1.86-4.85 1 1 0 0 1 .54-1.19 3 3 0 0 0 1.32-3.83 3 3 0 0 0-.03-5.87 3 3 0 0 0-2.9 3.8 7.87 7.87 0 0 0 2.3 5.7 1 1 0 0 1 .29.69 1 1 0 0 1-.3.7 9 9 0 1 1 3.64-1.7" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </a>
            </div>
          </div>

          {/* Dynamic Footer Columns */}
          {FOOTER_COLS.map((col, index) => (
            <div key={index} className="footer__col">
              <p className="footer__col-heading">{col.heading}</p>
              <ul className="footer__links">
                {col.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link to={`/${link.toLowerCase().replace(/ /g, '-')}`}>
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">© {currentYear} Scentora Luxe. All rights reserved.</p>
          <div className="footer__payments" aria-label="Accepted payment methods">
            <span className="pay-badge">VISA</span>
            <span className="pay-badge">Mastercard</span>
            <span className="pay-badge">AMEX</span>
            <span className="pay-badge">PayPal</span>
            <span className="pay-badge">Apple Pay</span>
            <span className="pay-badge">Google Pay</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;