import React, { useState } from 'react';
import { ShoppingCart, Star, Filter, Heart, ChevronRight, SlidersHorizontal } from 'lucide-react';

const products = [
  { id: 1, name: 'Organic Cotton Polo', price: 899, original: 1299, rating: 4.8, reviews: 1240, image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=400&q=80', category: 'Apparel', tiers: [{ qty: '1-10', price: 899 }, { qty: '11-50', price: 799 }, { qty: '51+', price: 699 }] },
  { id: 2, name: 'Wireless Earbuds Pro', price: 1299, original: 1999, rating: 4.9, reviews: 856, image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80', category: 'Electronics', tiers: [{ qty: '1-5', price: 1299 }, { qty: '6-20', price: 1099 }, { qty: '21+', price: 899 }] },
  { id: 3, name: 'Executive Leather Diary', price: 699, original: 999, rating: 4.7, reviews: 432, image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&q=80', category: 'Stationery', tiers: [{ qty: '1-10', price: 699 }, { qty: '11-30', price: 599 }, { qty: '31+', price: 499 }] },
  { id: 4, name: 'Smart Desk Organizer', price: 849, original: 1200, rating: 4.6, reviews: 289, image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=400&q=80', category: 'Home', tiers: [{ qty: '1-5', price: 849 }, { qty: '6-15', price: 749 }, { qty: '16+', price: 649 }] },
  { id: 5, name: 'Minimalist Wall Clock', price: 1599, original: 2299, rating: 4.5, reviews: 172, image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=400&q=80', category: 'Home', tiers: [{ qty: '1-5', price: 1599 }, { qty: '6-15', price: 1399 }, { qty: '16+', price: 1199 }] },
  { id: 6, name: 'Bamboo Gift Kit', price: 1199, original: 1699, rating: 4.8, reviews: 564, image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&q=80', category: 'Gift Kits', tiers: [{ qty: '1-10', price: 1199 }, { qty: '11-50', price: 999 }, { qty: '51+', price: 849 }] },
];

const B2CStore = () => {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Apparel', 'Electronics', 'Stationery', 'Home', 'Gift Kits'];
  const filtered = activeCategory === 'All' ? products : products.filter(p => p.category === activeCategory);
  const total = cart.reduce((s, item) => s + item.price, 0);

  return (
    <div style={{ background: '#F7F8FA', minHeight: '100vh', paddingTop: '2rem', paddingBottom: '4rem' }}>
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem' }}>All <span style={{ color: '#FF6A00' }}>Products</span></h1>
            <p style={{ color: '#6B7280', fontSize: '0.9rem' }}>Showing {filtered.length} products</p>
          </div>
          <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.65rem 1.25rem', background: 'white', border: '1px solid #E5E7EB', borderRadius: '8px', fontWeight: 600, fontSize: '0.9rem', color: '#374151' }}>
            <SlidersHorizontal size={16} /> Filters
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: '0.5rem 1.25rem', borderRadius: '999px', fontWeight: 600, fontSize: '0.85rem', transition: 'all 0.2s',
                background: activeCategory === cat ? '#FF6A00' : 'white',
                color: activeCategory === cat ? 'white' : '#374151',
                border: `1px solid ${activeCategory === cat ? '#FF6A00' : '#E5E7EB'}`
              }}
            >{cat}</button>
          ))}
        </div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem' }}>
          {filtered.map(p => {
            const discount = Math.round(((p.original - p.price) / p.original) * 100);
            const inWishlist = wishlist.includes(p.id);
            return (
              <div key={p.id} style={{ background: 'white', borderRadius: '12px', border: '1px solid #E5E7EB', overflow: 'hidden', transition: 'all 0.25s', cursor: 'pointer' }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.1)'; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderColor = 'transparent'; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.borderColor = '#E5E7EB'; }}
              >
                <div style={{ position: 'relative' }}>
                  <img src={p.image} alt={p.name} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                  <span style={{ position: 'absolute', top: '10px', left: '10px', background: '#ECFDF5', color: '#059669', fontSize: '0.7rem', fontWeight: 700, padding: '3px 10px', borderRadius: '20px' }}>{discount}% OFF</span>
                  <button
                    onClick={(e) => { e.stopPropagation(); setWishlist(inWishlist ? wishlist.filter(id => id !== p.id) : [...wishlist, p.id]); }}
                    style={{ position: 'absolute', top: '10px', right: '10px', width: '32px', height: '32px', background: 'white', border: 'none', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.12)' }}
                  >
                    <Heart size={16} fill={inWishlist ? '#EF4444' : 'none'} color={inWishlist ? '#EF4444' : '#9CA3AF'} />
                  </button>
                </div>
                <div style={{ padding: '1rem' }}>
                  <p style={{ fontSize: '0.75rem', color: '#9CA3AF', marginBottom: '0.3rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{p.category}</p>
                  <h3 style={{ fontSize: '0.95rem', marginBottom: '0.5rem' }}>{p.name}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '0.75rem', color: '#F59E0B', fontSize: '0.8rem' }}>
                    <Star size={13} fill="#F59E0B" />
                    <span style={{ fontWeight: 700 }}>{p.rating}</span>
                    <span style={{ color: '#9CA3AF' }}>({p.reviews.toLocaleString()})</span>
                  </div>
                  {/* Tier Pricing */}
                  <div style={{ background: '#F7F8FA', borderRadius: '8px', padding: '0.6rem', marginBottom: '0.75rem' }}>
                    <p style={{ fontSize: '0.65rem', color: '#9CA3AF', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.4rem' }}>Tier Pricing</p>
                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'space-between' }}>
                      {p.tiers.map((t, i) => (
                        <div key={i} style={{ textAlign: 'center' }}>
                          <p style={{ fontSize: '0.8rem', fontWeight: 700, color: '#1A1A2E' }}>₹{t.price}</p>
                          <p style={{ fontSize: '0.62rem', color: '#9CA3AF' }}>{t.qty} pcs</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <span style={{ fontSize: '1.15rem', fontWeight: 800, color: '#1A1A2E' }}>₹{p.price}</span>
                      <span style={{ fontSize: '0.8rem', color: '#9CA3AF', textDecoration: 'line-through', marginLeft: '0.4rem' }}>₹{p.original}</span>
                    </div>
                    <button
                      onClick={() => setCart([...cart, p])}
                      style={{ padding: '0.5rem 1rem', background: '#FF6A00', color: 'white', borderRadius: '6px', fontWeight: 700, fontSize: '0.82rem', transition: 'all 0.2s' }}
                      onMouseEnter={e => e.currentTarget.style.background = '#E55F00'}
                      onMouseLeave={e => e.currentTarget.style.background = '#FF6A00'}
                    >Add +</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Cart */}
      {cart.length > 0 && (
        <div style={{
          position: 'fixed', bottom: '24px', right: '24px', zIndex: 999,
          background: 'white', borderRadius: '16px', padding: '1rem 1.5rem',
          boxShadow: '0 16px 48px rgba(0,0,0,0.16)', border: '1px solid #E5E7EB',
          display: 'flex', alignItems: 'center', gap: '1rem'
        }}>
          <div style={{ width: '40px', height: '40px', background: '#FFF3EC', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            <ShoppingCart size={20} color="#FF6A00" />
            <span style={{ position: 'absolute', top: '-8px', right: '-8px', background: '#FF6A00', color: 'white', borderRadius: '50%', width: '20px', height: '20px', fontSize: '0.7rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{cart.length}</span>
          </div>
          <div>
            <p style={{ fontSize: '0.8rem', color: '#9CA3AF' }}>{cart.length} item{cart.length > 1 ? 's' : ''}</p>
            <p style={{ fontSize: '1rem', fontWeight: 800 }}>₹{total.toLocaleString()}</p>
          </div>
          <button style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.65rem 1.25rem', background: '#FF6A00', color: 'white', borderRadius: '8px', fontWeight: 700, fontSize: '0.9rem' }}>
            Checkout <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
};

export default B2CStore;
