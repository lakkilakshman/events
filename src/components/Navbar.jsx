import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Search, Package, ChevronDown, Grid } from 'lucide-react';

const MEGA_MENU = [
  {
    label: 'Apparel & Accessories',
    items: [
      { name: 'Polo T-Shirts', image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=120&q=80' },
      { name: 'Hoodies', image: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=120&q=80' },
      { name: 'Caps & Hats', image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=120&q=80' },
      { name: 'Branded Bags', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=120&q=80' },
      { name: 'Formal Shirts', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=120&q=80' },
      { name: 'Jackets', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=120&q=80' },
      { name: 'Wallets', image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=120&q=80' },
      { name: 'Watches', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=120&q=80' },
    ],
  },
  {
    label: 'Consumer Electronics',
    items: [
      { name: 'Earbuds', image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=120&q=80' },
      { name: 'Smart Watches', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=120&q=80' },
      { name: 'BT Speakers', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=120&q=80' },
      { name: 'Power Banks', image: 'https://images.unsplash.com/photo-1585338447937-7082f8fc763d?w=120&q=80' },
      { name: 'Headphones', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=120&q=80' },
      { name: 'Charging Pads', image: 'https://images.unsplash.com/photo-1585338447937-7082f8fc763d?w=120&q=80' },
      { name: 'USB Hubs', image: 'https://images.unsplash.com/photo-1625014618427-fbc980b974f5?w=120&q=80' },
      { name: 'Desk Lamps', image: 'https://images.unsplash.com/photo-1534073828943-f801091bb18c?w=120&q=80' },
    ],
  },
  {
    label: 'Sports & Entertainment',
    items: [
      { name: 'Yoga Mats', image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=120&q=80' },
      { name: 'Water Bottles', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=120&q=80' },
      { name: 'Fitness Bands', image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=120&q=80' },
      { name: 'Backpacks', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=120&q=80' },
      { name: 'Dumbbells', image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=120&q=80' },
      { name: 'Sports Shoes', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&q=80' },
      { name: 'Footballs', image: 'https://images.unsplash.com/photo-1614632537239-e2258ed3c2e5?w=120&q=80' },
      { name: 'Skipping Ropes', image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=120&q=80' },
    ],
  },
  {
    label: 'Home & Garden',
    items: [
      { name: 'Wall Clocks', image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=120&q=80' },
      { name: 'Desk Plants', image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=120&q=80' },
      { name: 'Candles', image: 'https://images.unsplash.com/photo-1603905492946-b2e41f3c1a6a?w=120&q=80' },
      { name: 'Mugs & Cups', image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=120&q=80' },
      { name: 'Table Lamps', image: 'https://images.unsplash.com/photo-1534073828943-f801091bb18c?w=120&q=80' },
      { name: 'Photo Frames', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=120&q=80' },
      { name: 'Coasters', image: 'https://images.unsplash.com/photo-1603905492946-b2e41f3c1a6a?w=120&q=80' },
      { name: 'Storage Boxes', image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=120&q=80' },
    ],
  },
  {
    label: 'Gift Kits & Hampers',
    items: [
      { name: 'Welcome Kits', image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=120&q=80' },
      { name: 'Festival Hampers', image: 'https://images.unsplash.com/photo-1513201099705-a9746072f3f2?w=120&q=80' },
      { name: 'Luxury Boxes', image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=120&q=80' },
      { name: 'Employee Kits', image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=120&q=80' },
      { name: 'Diwali Kits', image: 'https://images.unsplash.com/photo-1513201099705-a9746072f3f2?w=120&q=80' },
      { name: 'Eco Hampers', image: 'https://images.unsplash.com/photo-1585914924626-15adac1e6402?w=120&q=80' },
      { name: 'Birthday Sets', image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=120&q=80' },
      { name: 'Wedding Favors', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=120&q=80' },
    ],
  },
  {
    label: 'Stationery & Office',
    items: [
      { name: 'Leather Diaries', image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=120&q=80' },
      { name: 'Pen Sets', image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=120&q=80' },
      { name: 'Notebooks', image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=120&q=80' },
      { name: 'Desk Organizers', image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=120&q=80' },
      { name: 'Card Holders', image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=120&q=80' },
      { name: 'Mouse Pads', image: 'https://images.unsplash.com/photo-1625014618427-fbc980b974f5?w=120&q=80' },
      { name: 'Calendars', image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=120&q=80' },
      { name: 'Sticky Notes', image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=120&q=80' },
    ],
  },
  {
    label: 'Tech Gadgets',
    items: [
      { name: 'Smart Speakers', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=120&q=80' },
      { name: 'Fitness Trackers', image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=120&q=80' },
      { name: 'Smart Lights', image: 'https://images.unsplash.com/photo-1534073828943-f801091bb18c?w=120&q=80' },
      { name: 'Charging Pads', image: 'https://images.unsplash.com/photo-1585338447937-7082f8fc763d?w=120&q=80' },
      { name: 'Mini Projectors', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=120&q=80' },
      { name: 'VR Headsets', image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=120&q=80' },
      { name: 'Action Cameras', image: 'https://images.unsplash.com/photo-1519183071298-a2962feb14f4?w=120&q=80' },
      { name: 'Smart Plugs', image: 'https://images.unsplash.com/photo-1625014618427-fbc980b974f5?w=120&q=80' },
    ],
  },
  {
    label: 'Custom Branding',
    items: [
      { name: 'Logo T-Shirts', image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=120&q=80' },
      { name: 'Branded Mugs', image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=120&q=80' },
      { name: 'Custom Bags', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=120&q=80' },
      { name: 'Printed Caps', image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=120&q=80' },
      { name: 'Logo Notebooks', image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=120&q=80' },
      { name: 'Engraved Pens', image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=120&q=80' },
      { name: 'Custom Bottles', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=120&q=80' },
      { name: 'Branded USB', image: 'https://images.unsplash.com/photo-1625014618427-fbc980b974f5?w=120&q=80' },
    ],
  },
];

const Navbar = () => {
  const [megaOpen, setMegaOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Products', path: '/b2c' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <div style={{ background: 'white', boxShadow: '0 1px 4px rgba(0,0,0,0.07)', position: 'sticky', top: 0, zIndex: 1000 }}>
      <style>{`
        .nav-top-row { max-width: 1280px; margin: 0 auto; padding: 0.75rem 2rem; display: flex; align-items: center; gap: 1.5rem; }
        .nav-search-wrapper { flex: 1; display: flex; min-width: 200px; }
        .nav-actions-wrapper { display: flex; align-items: center; gap: 1rem; flex-shrink: 0; }
        .nav-bottom-row { max-width: 1280px; margin: 0 auto; padding: 0 2rem; display: flex; align-items: center; overflow-x: auto; scrollbar-width: none; white-space: nowrap; }
        .nav-bottom-row::-webkit-scrollbar { display: none; }
        .nav-links { display: flex; }
        
        /* Mega Menu Responsive */
        .mega-menu-wrapper { position: fixed; top: auto; left: 0; right: 0; z-index: 999; display: flex; flex-direction: row; background: white; border: 1px solid #E5E7EB; border-top: none; box-shadow: 0 16px 40px rgba(0,0,0,0.12); max-width: 860px; margin-left: 2rem; border-radius: 0 0 12px 12px; overflow: hidden; }
        .mega-left { width: 220px; flex-shrink: 0; background: #FAFAFA; border-right: 1px solid #E5E7EB; overflow-y: auto; max-height: 420px; }
        .mega-cat-btn { display: flex; align-items: center; justify-content: space-between; width: 100%; text-align: left; padding: 0.75rem 1rem; font-size: 0.88rem; font-weight: 500; color: #374151; background: transparent; border-left: 3px solid transparent; border-bottom: 1px solid #F3F4F6; cursor: pointer; transition: all 0.12s; }
        .mega-cat-btn.active { font-weight: 700; color: #FF6A00; background: #FFF3EC; border-left-color: #FF6A00; }
        .mega-right-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem 0.75rem; }
        
        @media (max-width: 768px) {
          .nav-top-row { padding: 0.75rem 1rem; flex-wrap: wrap; gap: 0.75rem; justify-content: space-between; }
          .nav-search-wrapper { order: 3; flex-basis: 100%; min-width: 100%; }
          .nav-bottom-row { padding: 0 1rem; gap: 0.5rem; }
          .hide-on-mobile { display: none !important; }
          .nav-actions-wrapper { gap: 0.5rem; }
          .nav-btn-text { display: none; }
          
          /* Mega Menu Mobile Overrides */
          .mega-menu-wrapper { flex-direction: column; margin-left: 0; max-width: 100%; max-height: 80vh; overflow-y: auto; border-radius: 0; }
          .mega-left { width: 100%; display: flex; flex-direction: row; overflow-x: auto; overflow-y: hidden; max-height: none; border-right: none; border-bottom: 1px solid #E5E7EB; scrollbar-width: none; }
          .mega-left::-webkit-scrollbar { display: none; }
          .mega-cat-btn { width: auto; white-space: nowrap; border-left: none; border-bottom: 2px solid transparent; padding: 0.75rem 1.25rem; }
          .mega-cat-btn.active { border-left-color: transparent; border-bottom-color: #FF6A00; background: transparent; }
          .mega-right-grid { grid-template-columns: repeat(2, 1fr); gap: 1rem; }
        }
      `}</style>

      {/* ── ROW 1: Logo + Search + Actions ── */}
      <div className="nav-top-row">

        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0, textDecoration: 'none' }}>
          <div style={{ width: 38, height: 38, background: '#FF6A00', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Package size={22} color="white" />
          </div>
          <span style={{ fontSize: '1.4rem', fontFamily: 'Poppins,sans-serif', fontWeight: 800, color: '#1A1A2E' }}>
            Gift<span style={{ color: '#FF6A00' }}>Corp</span>
          </span>
        </Link>

        {/* Search */}
        <div className="nav-search-wrapper">
          <input value={query} onChange={e => setQuery(e.target.value)}
            placeholder="Search products, vendors..."
            style={{ flex: 1, height: 42, padding: '0 1rem', fontSize: '0.95rem', border: '2px solid #FF6A00', borderRight: 'none', borderRadius: '8px 0 0 8px', outline: 'none', fontFamily: 'Inter,sans-serif' }} />
          <button style={{ height: 42, padding: '0 1.2rem', background: '#FF6A00', color: 'white', border: 'none', borderRadius: '0 8px 8px 0', cursor: 'pointer', fontWeight: 700, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Search size={17} /> <span className="nav-btn-text">Search</span>
          </button>
        </div>

        {/* Actions */}
        <div className="nav-actions-wrapper">
          <Link to="/b2c" style={{ position: 'relative', color: '#374151', padding: '0.4rem' }}>
            <ShoppingCart size={24} />
            <span style={{ position: 'absolute', top: -2, right: -2, background: '#FF6A00', color: 'white', borderRadius: '50%', width: 18, height: 18, fontSize: '0.65rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>0</span>
          </Link>
          <Link to="/auth" className="hide-on-mobile" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#374151', fontWeight: 600, fontSize: '0.9rem', padding: '0.4rem 0.75rem', borderRadius: 6, transition: 'all 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.color = '#FF6A00'; e.currentTarget.style.background = '#FFF3EC'; }}
            onMouseLeave={e => { e.currentTarget.style.color = '#374151'; e.currentTarget.style.background = 'transparent'; }}>
            <User size={18} /> Sign in
          </Link>
          <Link to="/auth" style={{ padding: '0.5rem 1.1rem', background: '#FF6A00', color: 'white', borderRadius: 6, fontWeight: 700, fontSize: '0.88rem', transition: 'background 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.background = '#E55F00'}
            onMouseLeave={e => e.currentTarget.style.background = '#FF6A00'}>
            Sign In
          </Link>
        </div>
      </div>

      {/* ── ROW 2: All Categories (mega) + Nav links + Utilities ── */}
      <div style={{ borderTop: '1px solid #F3F4F6', position: 'relative' }}>
        <div className="nav-bottom-row">

          {/* All Categories trigger */}
          <div
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
            style={{ position: 'relative' }}
          >
            <button style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.7rem 1.25rem 0.7rem 0', fontWeight: 700, fontSize: '0.9rem',
              color: megaOpen ? '#FF6A00' : '#1A1A2E',
              borderRight: '1px solid #E5E7EB', marginRight: '0.5rem',
              background: 'none', cursor: 'pointer', whiteSpace: 'nowrap',
            }}>
              <Grid size={17} color="#FF6A00" />
              All categories
              <ChevronDown size={14} color="#9CA3AF"
                style={{ transform: megaOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
            </button>

            {/* ── MEGA DROPDOWN ── */}
            {megaOpen && (
              <div className="mega-menu-wrapper">
                {/* Left: Category list */}
                <div className="mega-left">
                  {MEGA_MENU.map((cat, i) => (
                    <button
                      key={cat.label}
                      className={`mega-cat-btn ${activeIndex === i ? 'active' : ''}`}
                      onMouseEnter={() => setActiveIndex(i)}
                      onClick={() => { navigate(`/?cat=${encodeURIComponent(cat.label)}`); setMegaOpen(false); }}
                    >
                      {cat.label}
                      <span className="hide-on-mobile" style={{ fontSize: '0.7rem', color: '#9CA3AF' }}>›</span>
                    </button>
                  ))}
                </div>

                {/* Right: Circular items grid */}
                <div style={{ flex: 1, padding: '1.25rem 1.5rem', background: 'white', maxHeight: '100%', overflowY: 'auto' }}>
                  <p style={{ fontSize: '0.78rem', fontWeight: 700, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '1rem' }}>
                    {MEGA_MENU[activeIndex].label}
                  </p>
                  <div className="mega-right-grid">
                    {MEGA_MENU[activeIndex].items.map(item => (
                      <Link
                        key={item.name}
                        to="/b2c"
                        onClick={() => setMegaOpen(false)}
                        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}
                      >
                        <div style={{
                          width: 80, height: 80, borderRadius: '50%', overflow: 'hidden',
                          border: '2px solid #F3F4F6',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                          transition: 'all 0.2s',
                          flexShrink: 0,
                        }}
                          onMouseEnter={e => { e.currentTarget.style.borderColor = '#FF6A00'; e.currentTarget.style.transform = 'scale(1.08)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(255,106,0,0.25)'; }}
                          onMouseLeave={e => { e.currentTarget.style.borderColor = '#F3F4F6'; e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)'; }}
                        >
                          <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <span style={{ fontSize: '0.74rem', fontWeight: 600, color: '#374151', textAlign: 'center', lineHeight: 1.3 }}>{item.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Nav links */}
          <div className="nav-links">
            {navLinks.map(link => (
              <Link key={link.path} to={link.path}
                style={{ padding: '0.7rem 1rem', fontSize: '0.88rem', fontWeight: 500, color: '#4B5563', borderBottom: '2px solid transparent', transition: 'all 0.2s', whiteSpace: 'nowrap', textDecoration: 'none' }}
                onMouseEnter={e => { e.currentTarget.style.color = '#FF6A00'; e.currentTarget.style.borderBottomColor = '#FF6A00'; }}
                onMouseLeave={e => { e.currentTarget.style.color = '#4B5563'; e.currentTarget.style.borderBottomColor = 'transparent'; }}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Utility links */}
          <div className="hide-on-mobile" style={{ marginLeft: 'auto', display: 'flex' }}>
            {['Verified Vendors', 'Bulk Pricing', 'Sell on GiftCorp'].map((label, i) => (
              <Link key={label} to={i === 2 ? '/vendor' : '/b2c'}
                style={{ padding: '0.7rem 1rem', fontSize: '0.82rem', color: '#6B7280', fontWeight: 500, whiteSpace: 'nowrap', transition: 'color 0.2s', textDecoration: 'none' }}
                onMouseEnter={e => e.currentTarget.style.color = '#FF6A00'}
                onMouseLeave={e => e.currentTarget.style.color = '#6B7280'}>
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
