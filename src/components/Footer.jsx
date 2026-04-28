import React from 'react';
import { Link } from 'react-router-dom';
import { Package, Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

const socialLinks = [
  { label: 'f', title: 'Facebook' },
  { label: 'in', title: 'Instagram' },
  { label: '𝕏', title: 'Twitter/X' },
  { label: 'li', title: 'LinkedIn' },
];

const Footer = () => {
  return (
    <footer style={{ background: '#1A1A2E', color: '#D1D5DB', paddingTop: '4rem' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '3rem', paddingBottom: '3rem', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>

          {/* Brand */}
          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <div style={{ width: '36px', height: '36px', background: '#FF6A00', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Package size={20} color="white" />
              </div>
              <span style={{ fontSize: '1.3rem', fontFamily: 'Poppins', fontWeight: 800, color: 'white' }}>
                Gift<span style={{ color: '#FF6A00' }}>Corp</span>
              </span>
            </Link>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
              India's leading B2B corporate gifting platform. Connecting vendors, businesses, and individuals.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {socialLinks.map((s) => (
                <a key={s.title} href="#" title={s.title} style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9CA3AF', fontSize: '0.8rem', fontWeight: 800, transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#FF6A00'; e.currentTarget.style.color = 'white'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = '#9CA3AF'; }}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* For Business */}
          <div>
            <h4 style={{ color: 'white', marginBottom: '1.25rem', fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '1px' }}>For Business</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { label: 'Corporate Bulk Orders', path: '/corporate' },
                { label: 'Become a Vendor', path: '/vendor' },
                { label: 'Vendor Dashboard', path: '/vendor' },
                { label: 'Corporate Dashboard', path: '/corporate' },
                { label: 'Admin Panel', path: '/admin' },
              ].map(link => (
                <li key={link.label}>
                  <Link to={link.path} style={{ fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.4rem', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#FF6A00'}
                    onMouseLeave={e => e.currentTarget.style.color = '#D1D5DB'}
                  >
                    <ArrowRight size={14} /> {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: 'white', marginBottom: '1.25rem', fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { label: 'Shop All Products', path: '/b2c' },
                { label: 'T-Shirts & Apparel', path: '/b2c' },
                { label: 'Tech Gifts', path: '/b2c' },
                { label: 'Gift Kits', path: '/b2c' },
                { label: 'Custom Branding', path: '/corporate' },
              ].map(link => (
                <li key={link.label}>
                  <Link to={link.path} style={{ fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.4rem', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#FF6A00'}
                    onMouseLeave={e => e.currentTarget.style.color = '#D1D5DB'}
                  >
                    <ArrowRight size={14} /> {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: 'white', marginBottom: '1.25rem', fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Contact Us</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { Icon: Phone, text: '+91 98765 43210' },
                { Icon: Mail, text: 'support@giftcorp.in' },
                { Icon: MapPin, text: 'Hyderabad, Telangana, India' },
              ].map(({ Icon, text }) => (
                <div key={text} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.9rem' }}>
                  <Icon size={16} color="#FF6A00" style={{ marginTop: '3px', flexShrink: 0 }} />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ padding: '1.5rem 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', fontSize: '0.85rem' }}>
          <p>© 2026 GiftCorp. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#" style={{ transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = '#FF6A00'} onMouseLeave={e => e.currentTarget.style.color = ''}>Privacy Policy</a>
            <a href="#" style={{ transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = '#FF6A00'} onMouseLeave={e => e.currentTarget.style.color = ''}>Terms of Service</a>
            <a href="#" style={{ transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = '#FF6A00'} onMouseLeave={e => e.currentTarget.style.color = ''}>Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
