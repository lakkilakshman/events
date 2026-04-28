import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Star, TrendingUp, ChevronRight, ShieldCheck, Truck, RotateCcw, Headphones,
  ArrowRight, Search
} from 'lucide-react';

const SIDEBAR = [
  'Categories for you',
  'Apparel & Accessories',
  'Consumer Electronics',
  'Sports & Entertainment',
  'Home & Garden',
  'Gift Kits & Hampers',
  'Stationery & Office',
  'Tech Gadgets',
  'Custom Branding',
];

const CAT_GRIDS = {
  'Categories for you': [
    { name: 'Custom T-Shirts', image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=200&q=80' },
    { name: 'Tech Gadgets', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=200&q=80' },
    { name: 'Gift Hampers', image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=200&q=80' },
    { name: 'Wireless Earbuds', image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=200&q=80' },
    { name: 'Smart Watches', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&q=80' },
    { name: 'Leather Diaries', image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=200&q=80' },
    { name: 'Desk Accessories', image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=200&q=80' },
    { name: 'Branded Apparel', image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=200&q=80' },
    { name: 'Eco Kits', image: 'https://images.unsplash.com/photo-1585914924626-15adac1e6402?w=200&q=80' },
    { name: 'Sports Gear', image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=200&q=80' },
    { name: 'Home Decor', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=200&q=80' },
    { name: 'Kids Gifts', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80' },
  ],
  'Apparel & Accessories': [
    { name: 'Polo T-Shirts', image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=200&q=80' },
    { name: 'Hoodies', image: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=200&q=80' },
    { name: 'Caps & Hats', image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=200&q=80' },
    { name: 'Branded Bags', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=200&q=80' },
    { name: 'Formal Shirts', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=200&q=80' },
    { name: 'Jackets', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=200&q=80' },
    { name: 'Socks', image: 'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=200&q=80' },
    { name: 'Scarves', image: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=200&q=80' },
    { name: 'Belts', image: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=200&q=80' },
    { name: 'Wallets', image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=200&q=80' },
    { name: 'Sunglasses', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=200&q=80' },
    { name: 'Watches', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&q=80' },
  ],
  'Consumer Electronics': [
    { name: 'Earbuds', image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=200&q=80' },
    { name: 'Smart Watches', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&q=80' },
    { name: 'Bluetooth Speakers', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=200&q=80' },
    { name: 'Power Banks', image: 'https://images.unsplash.com/photo-1585338447937-7082f8fc763d?w=200&q=80' },
    { name: 'USB Hubs', image: 'https://images.unsplash.com/photo-1625014618427-fbc980b974f5?w=200&q=80' },
    { name: 'Webcams', image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=200&q=80' },
    { name: 'Desk Lamps', image: 'https://images.unsplash.com/photo-1534073828943-f801091bb18c?w=200&q=80' },
    { name: 'Keyboards', image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=200&q=80' },
    { name: 'Mouse Pads', image: 'https://images.unsplash.com/photo-1625014618427-fbc980b974f5?w=200&q=80' },
    { name: 'Headphones', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80' },
    { name: 'Phone Stands', image: 'https://images.unsplash.com/photo-1585338447937-7082f8fc763d?w=200&q=80' },
    { name: 'Cables & Adapters', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=200&q=80' },
  ],
  'Sports & Entertainment': [
    { name: 'Yoga Mats', image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=200&q=80' },
    { name: 'Water Bottles', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=200&q=80' },
    { name: 'Fitness Bands', image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=200&q=80' },
    { name: 'Sports T-Shirts', image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=200&q=80' },
    { name: 'Cricket Kits', image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=200&q=80' },
    { name: 'Footballs', image: 'https://images.unsplash.com/photo-1614632537239-e2258ed3c2e5?w=200&q=80' },
    { name: 'Dumbbells', image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=200&q=80' },
    { name: 'Backpacks', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200&q=80' },
    { name: 'Skipping Ropes', image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=200&q=80' },
    { name: 'Gym Gloves', image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=200&q=80' },
    { name: 'Resistance Bands', image: 'https://images.unsplash.com/photo-1583454122297-7a3f3d3e7faf?w=200&q=80' },
    { name: 'Sports Shoes', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&q=80' },
  ],
  'Home & Garden': [
    { name: 'Wall Clocks', image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=200&q=80' },
    { name: 'Photo Frames', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=200&q=80' },
    { name: 'Desk Plants', image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=200&q=80' },
    { name: 'Candles', image: 'https://images.unsplash.com/photo-1603905492946-b2e41f3c1a6a?w=200&q=80' },
    { name: 'Cushion Covers', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=200&q=80' },
    { name: 'Table Runners', image: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=200&q=80' },
    { name: 'Storage Boxes', image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=200&q=80' },
    { name: 'Mugs & Cups', image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=200&q=80' },
    { name: 'Coasters', image: 'https://images.unsplash.com/photo-1603905492946-b2e41f3c1a6a?w=200&q=80' },
    { name: 'Door Mats', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=200&q=80' },
    { name: 'Table Lamps', image: 'https://images.unsplash.com/photo-1534073828943-f801091bb18c?w=200&q=80' },
    { name: 'Wind Chimes', image: 'https://images.unsplash.com/photo-1603905492946-b2e41f3c1a6a?w=200&q=80' },
  ],
  'Gift Kits & Hampers': [
    { name: 'Welcome Kits', image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=200&q=80' },
    { name: 'Festival Hampers', image: 'https://images.unsplash.com/photo-1513201099705-a9746072f3f2?w=200&q=80' },
    { name: 'Employee Kits', image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=200&q=80' },
    { name: 'Luxury Boxes', image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=200&q=80' },
    { name: 'Wedding Favors', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=200&q=80' },
    { name: 'Baby Showers', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80' },
    { name: 'Birthday Hampers', image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=200&q=80' },
    { name: 'Diwali Kits', image: 'https://images.unsplash.com/photo-1513201099705-a9746072f3f2?w=200&q=80' },
    { name: 'Christmas Sets', image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=200&q=80' },
    { name: 'Thank You Kits', image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=200&q=80' },
    { name: 'Eco Hampers', image: 'https://images.unsplash.com/photo-1585914924626-15adac1e6402?w=200&q=80' },
    { name: 'Premium Sets', image: 'https://images.unsplash.com/photo-1513201099705-a9746072f3f2?w=200&q=80' },
  ],
  'Stationery & Office': [
    { name: 'Leather Diaries', image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=200&q=80' },
    { name: 'Pen Sets', image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=200&q=80' },
    { name: 'Sticky Notes', image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=200&q=80' },
    { name: 'Desk Organizers', image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=200&q=80' },
    { name: 'Notebooks', image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=200&q=80' },
    { name: 'Card Holders', image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=200&q=80' },
    { name: 'Letter Openers', image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=200&q=80' },
    { name: 'Calendars', image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=200&q=80' },
    { name: 'Mouse Pads', image: 'https://images.unsplash.com/photo-1625014618427-fbc980b974f5?w=200&q=80' },
    { name: 'Paper Weights', image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=200&q=80' },
    { name: 'Folders', image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=200&q=80' },
    { name: 'Stamps', image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=200&q=80' },
  ],
  'Tech Gadgets': [
    { name: 'Smart Speakers', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=200&q=80' },
    { name: 'Fitness Trackers', image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=200&q=80' },
    { name: 'Mini Projectors', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=200&q=80' },
    { name: 'Smart Lights', image: 'https://images.unsplash.com/photo-1534073828943-f801091bb18c?w=200&q=80' },
    { name: 'Charging Pads', image: 'https://images.unsplash.com/photo-1585338447937-7082f8fc763d?w=200&q=80' },
    { name: 'Drone Cameras', image: 'https://images.unsplash.com/photo-1519183071298-a2962feb14f4?w=200&q=80' },
    { name: 'VR Headsets', image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=200&q=80' },
    { name: 'Smart Plugs', image: 'https://images.unsplash.com/photo-1625014618427-fbc980b974f5?w=200&q=80' },
    { name: 'Portable Fans', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=200&q=80' },
    { name: 'USB Lamps', image: 'https://images.unsplash.com/photo-1534073828943-f801091bb18c?w=200&q=80' },
    { name: 'Cable Organizers', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=200&q=80' },
    { name: 'Action Cameras', image: 'https://images.unsplash.com/photo-1519183071298-a2962feb14f4?w=200&q=80' },
  ],
  'Custom Branding': [
    { name: 'Logo T-Shirts', image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=200&q=80' },
    { name: 'Branded Mugs', image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=200&q=80' },
    { name: 'Custom Bags', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=200&q=80' },
    { name: 'Printed Caps', image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=200&q=80' },
    { name: 'Engraved Pens', image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=200&q=80' },
    { name: 'Logo Notebooks', image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=200&q=80' },
    { name: 'Custom Badges', image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=200&q=80' },
    { name: 'Branded Keychains', image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=200&q=80' },
    { name: 'Custom Bottles', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=200&q=80' },
    { name: 'Branded USB Drives', image: 'https://images.unsplash.com/photo-1625014618427-fbc980b974f5?w=200&q=80' },
    { name: 'Embossed Diaries', image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=200&q=80' },
    { name: 'Logo Stickers', image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=200&q=80' },
  ],
};

const featured = [
  { id: 1, name: 'Premium Cotton Polo', price: 399, original: 599, rating: 4.8, reviews: 1240, badge: 'Bestseller', image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500&q=80' },
  { id: 2, name: 'Wireless Earbuds Pro', price: 1299, original: 1999, rating: 4.9, reviews: 856, badge: 'Hot', image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=500&q=80' },
  { id: 3, name: 'Executive Leather Diary', price: 699, original: 999, rating: 4.7, reviews: 432, badge: 'New', image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=500&q=80' },
  { id: 4, name: 'Smart Desk Organizer', price: 849, original: 1200, rating: 4.6, reviews: 289, badge: null, image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=500&q=80' },
];

const trustPoints = [
  { icon: ShieldCheck, title: 'Verified Vendors', desc: 'All vendors are KYC-verified for quality assurance' },
  { icon: Truck, title: 'Fast Delivery', desc: 'Pan-India delivery within 5-7 business days' },
  { icon: RotateCcw, title: 'Easy Returns', desc: '7-day hassle-free return policy' },
  { icon: Headphones, title: '24/7 Support', desc: 'Dedicated support for all your gifting needs' },
];

const ProductCard = ({ product }) => {
  const discount = Math.round(((product.original - product.price) / product.original) * 100);
  return (
    <div className="card" style={{ cursor: 'pointer' }}>
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <img src={product.image} alt={product.name} style={{ width: '100%', height: '220px', objectFit: 'cover' }} />
        {product.badge && (
          <span style={{
            position: 'absolute', top: '12px', left: '12px',
            background: product.badge === 'Bestseller' ? '#FF6A00' : product.badge === 'Hot' ? '#EF4444' : '#10B981',
            color: 'white', fontSize: '0.7rem', fontWeight: 700, padding: '3px 10px', borderRadius: '20px'
          }}>{product.badge}</span>
        )}
        <span style={{
          position: 'absolute', top: '12px', right: '12px',
          background: '#ECFDF5', color: '#059669', fontSize: '0.7rem', fontWeight: 700, padding: '3px 10px', borderRadius: '20px'
        }}>{discount}% OFF</span>
      </div>
      <div style={{ padding: '1rem' }}>
        <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>{product.name}</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '0.75rem', color: '#F59E0B', fontSize: '0.85rem' }}>
          <Star size={14} fill="#F59E0B" />
          <span style={{ fontWeight: 600 }}>{product.rating}</span>
          <span style={{ color: '#9CA3AF' }}>({product.reviews.toLocaleString()})</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span style={{ fontSize: '1.2rem', fontWeight: 800, color: '#1A1A2E' }}>₹{product.price}</span>
            <span style={{ fontSize: '0.85rem', color: '#9CA3AF', textDecoration: 'line-through', marginLeft: '0.5rem' }}>₹{product.original}</span>
          </div>
          <button style={{
            padding: '0.5rem 1rem', background: '#FF6A00', color: 'white',
            borderRadius: '6px', fontWeight: 600, fontSize: '0.85rem', transition: 'all 0.2s'
          }}
            onMouseEnter={e => e.currentTarget.style.background = '#E55F00'}
            onMouseLeave={e => e.currentTarget.style.background = '#FF6A00'}
          >Add</button>
        </div>
      </div>
    </div>
  );
};

const ROTATING_WORDS = ['Corporate Events', 'Team Celebrations', 'Festival Hampers', 'Client Gifting', 'Employee Awards'];

const Home = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCat = searchParams.get('cat') || 'Categories for you';
  const gridItems = CAT_GRIDS[activeCat] || CAT_GRIDS['Categories for you'];
  const [wordIndex, setWordIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const [heroSearch, setHeroSearch] = useState('');

  const handleSidebarClick = (cat) => {
    setSearchParams(cat === 'Categories for you' ? {} : { cat });
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setWordIndex(i => (i + 1) % ROTATING_WORDS.length);
        setFade(true);
      }, 350);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      {/* ─── Keyframe Animations ─── */}
      <style>{`
        @keyframes floatA { 0%,100%{transform:translateY(0px) rotate(-2deg)} 50%{transform:translateY(-18px) rotate(2deg)} }
        @keyframes floatB { 0%,100%{transform:translateY(0px) rotate(2deg)} 50%{transform:translateY(-12px) rotate(-2deg)} }
        @keyframes floatC { 0%,100%{transform:translateY(-8px)} 50%{transform:translateY(8px)} }
        @keyframes floatD { 0%,100%{transform:translateY(0px) scale(1)} 50%{transform:translateY(-14px) scale(1.03)} }
        @keyframes orb1   { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(30px,-20px) scale(1.1)} }
        @keyframes orb2   { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(-20px,25px) scale(1.08)} }
        @keyframes shimmer{ 0%{background-position:-400px 0} 100%{background-position:400px 0} }
        @keyframes badgePop{ 0%{opacity:0;transform:scale(0.8) translateY(-6px)} 100%{opacity:1;transform:scale(1) translateY(0)} }
        @keyframes pulse  { 0%,100%{box-shadow:0 0 0 0 rgba(255,106,0,0.4)} 70%{box-shadow:0 0 0 12px rgba(255,106,0,0)} }
        .hero-img-a { animation: floatA 5s ease-in-out infinite; }
        .hero-img-b { animation: floatB 6s ease-in-out infinite; }
        .hero-img-c { animation: floatC 4.5s ease-in-out infinite; }
        .hero-img-d { animation: floatD 7s ease-in-out infinite; }
        .hero-cta-primary:hover { transform: translateY(-2px) scale(1.03); box-shadow: 0 8px 28px rgba(255,106,0,0.45) !important; }
        .hero-cta-outline:hover { transform: translateY(-2px); background: #FFF3EC !important; }
        .tag-chip:hover { background: #FF6A00 !important; color: white !important; transform: translateY(-2px); }
        
        /* Mobile Responsive Utilities */
        .responsive-hero { display: grid; grid-template-columns: 55% 45%; gap: 2.5rem; align-items: center; position: relative; z-index: 1; }
        .hero-title { font-size: 3.2rem; }
        .cat-grid { display: grid; grid-template-columns: repeat(8, 1fr); gap: 1.5rem 1rem; }
        .feature-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.25rem; }
        .promo-banner { background: linear-gradient(135deg, #FF6A00 0%, #FF9F43 100%); border-radius: 20px; padding: 3rem; display: flex; justify-content: space-between; align-items: center; gap: 2rem; position: relative; overflow: hidden; }

        @media (max-width: 1024px) {
          .responsive-hero { grid-template-columns: 1fr; text-align: center; }
          .hero-title { font-size: 2.6rem; }
          .hero-left-content { display: flex; flex-direction: column; align-items: center; }
          .cat-grid { grid-template-columns: repeat(4, 1fr); }
          .feature-grid { grid-template-columns: repeat(2, 1fr); }
        }
        
        @media (max-width: 640px) {
          .hero-title { font-size: 2.2rem; }
          .cat-grid { grid-template-columns: repeat(2, 1fr); }
          .feature-grid { grid-template-columns: 1fr; }
          .promo-banner { flex-direction: column; text-align: center; padding: 2rem 1.5rem; }
        }
      `}</style>

      {/* ─── HERO ─── */}
      <section style={{ position: 'relative', overflow: 'hidden', background: 'linear-gradient(120deg, #FFF5EE 0%, #FFFFFF 50%, #F9FAFB 100%)', padding: '4rem 0 3rem' }}>
        {/* Subtle orb */}
        <div style={{ position: 'absolute', top: -100, left: -100, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,106,0,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div className="container responsive-hero">

          {/* ── LEFT ── */}
          <div className="hero-left-content">
            {/* Badge */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#FFF3EC', border: '1px solid #FFD0A8', color: '#FF6A00', fontSize: '0.78rem', fontWeight: 700, padding: '0.35rem 1rem', borderRadius: 50, marginBottom: '1.25rem' }}>
              🎁 India's #1 Corporate Gifting Platform
            </div>

            {/* Heading */}
            <h1 className="hero-title" style={{ fontWeight: 900, lineHeight: 1.12, color: '#111827', marginBottom: '0.3rem' }}>
              Premium Gifts for
            </h1>
            <h1 className="hero-title" style={{ fontWeight: 900, lineHeight: 1.12, marginBottom: '1.25rem' }}>
              <span style={{
                color: '#FF6A00',
                display: 'inline-block',
                opacity: fade ? 1 : 0,
                transform: fade ? 'translateY(0)' : 'translateY(-8px)',
                transition: 'opacity 0.3s ease, transform 0.3s ease',
              }}>{ROTATING_WORDS[wordIndex]}</span>
            </h1>

            <p style={{ color: '#6B7280', fontSize: '1.05rem', lineHeight: 1.75, marginBottom: '1.75rem', maxWidth: '460px' }}>
              Curated branded gifts, hampers &amp; tech kits for corporate events, festivals &amp; team rewards — delivered pan-India.
            </p>



            {/* CTAs */}
            <div style={{ display: 'flex', gap: '0.875rem', marginBottom: '2.5rem' }}>
              <Link to="/b2c" className="hero-cta-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.85rem 2rem', background: '#FF6A00', color: 'white', borderRadius: 50, fontWeight: 800, fontSize: '0.95rem', boxShadow: '0 4px 16px rgba(255,106,0,0.35)', transition: 'all 0.25s', textDecoration: 'none' }}>
                Shop Now <ArrowRight size={17} />
              </Link>
              <Link to="/corporate" className="hero-cta-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.85rem 2rem', background: 'white', color: '#FF6A00', border: '2px solid #FF6A00', borderRadius: 50, fontWeight: 700, fontSize: '0.95rem', transition: 'all 0.25s', textDecoration: 'none' }}>
                Get Bulk Quote
              </Link>
            </div>


          </div>

          {/* ── RIGHT: Clean image collage ── */}
          <div style={{ position: 'relative' }}>
            {/* Main big image */}
            <div style={{ borderRadius: 24, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,0.13)', aspectRatio: '4/3' }}>
              <img src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=700&q=85" alt="gift hampers" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </div>

            {/* Bottom row: 2 smaller images */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginTop: '0.75rem' }}>
              <div className="hero-img-a" style={{ borderRadius: 16, overflow: 'hidden', boxShadow: '0 12px 30px rgba(0,0,0,0.1)', height: 140 }}>
                <img src="https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&q=80" alt="t-shirts" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div className="hero-img-b" style={{ borderRadius: 16, overflow: 'hidden', boxShadow: '0 12px 30px rgba(0,0,0,0.1)', height: 140 }}>
                <img src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&q=80" alt="tech gifts" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>

            {/* Floating badge: Discount */}
            <div style={{ position: 'absolute', top: 16, right: -12, background: 'white', borderRadius: 14, padding: '0.6rem 0.9rem', boxShadow: '0 8px 28px rgba(0,0,0,0.13)', display: 'flex', alignItems: 'center', gap: '0.45rem', animation: 'floatC 4s ease-in-out infinite', zIndex: 10 }}>
              <div style={{ width: 36, height: 36, background: '#FFF3EC', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem' }}>🎉</div>
              <div>
                <p style={{ fontSize: '0.68rem', fontWeight: 700, color: '#374151', lineHeight: 1.2 }}>Bulk Discount</p>
                <p style={{ fontSize: '0.68rem', color: '#FF6A00', fontWeight: 800 }}>Up to 30% OFF</p>
              </div>
            </div>

            {/* Floating badge: Rating */}
            <div style={{ position: 'absolute', bottom: 160, left: -16, background: 'white', borderRadius: 14, padding: '0.6rem 0.9rem', boxShadow: '0 8px 28px rgba(0,0,0,0.13)', display: 'flex', alignItems: 'center', gap: '0.45rem', animation: 'floatB 5s ease-in-out infinite', zIndex: 10 }}>
              <div style={{ width: 36, height: 36, background: '#FFFBEB', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem' }}>⭐</div>
              <div>
                <p style={{ fontSize: '0.68rem', fontWeight: 700, color: '#374151', lineHeight: 1.2 }}>4.9 Rating</p>
                <p style={{ fontSize: '0.68rem', color: '#9CA3AF' }}>50K+ Reviews</p>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* ─── CATEGORIES: Main Category Circles ─── */}
      <section style={{ background: '#F7F8FA', padding: '2.5rem 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.75rem' }}>
            <div>
              <p style={{ fontSize: '0.78rem', fontWeight: 700, color: '#FF6A00', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.25rem' }}>Browse</p>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Shop by Category</h2>
            </div>
            <Link to="/b2c" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#FF6A00', fontWeight: 600, fontSize: '0.9rem' }}>
              Browse all <ChevronRight size={16} />
            </Link>
          </div>

          <div className="cat-grid">
            {[
              { name: 'Apparel & Accessories',    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=200&q=80' },
              { name: 'Consumer Electronics',     image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=200&q=80' },
              { name: 'Sports & Entertainment',   image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=200&q=80' },
              { name: 'Home & Garden',            image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=200&q=80' },
              { name: 'Gift Kits & Hampers',      image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=200&q=80' },
              { name: 'Stationery & Office',      image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=200&q=80' },
              { name: 'Tech Gadgets',             image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=200&q=80' },
              { name: 'Custom Branding',          image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=200&q=80' },
            ].map((cat) => (
              <Link key={cat.name} to={`/?cat=${encodeURIComponent(cat.name)}`}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
                <div style={{
                  width: 110, height: 110, borderRadius: '50%', overflow: 'hidden',
                  border: '2.5px solid #F3F4F6', background: 'white',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.08)', transition: 'all 0.22s', flexShrink: 0,
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#FF6A00'; e.currentTarget.style.transform = 'scale(1.08)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(255,106,0,0.22)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#F3F4F6'; e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.08)'; }}
                >
                  <img src={cat.image} alt={cat.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#374151', textAlign: 'center', lineHeight: 1.35 }}>{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>



      {/* ─── PROMO BANNER ─── */}
      <section style={{ padding: '4rem 0', background: 'white' }}>
        <div className="container">
          <div className="promo-banner">
            {/* Decorative BG pattern */}
            <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: '50%', background: 'radial-gradient(circle at top right, rgba(255,255,255,0.2) 0%, transparent 60%)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', bottom: -50, left: -50, width: 200, height: 200, background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
            
            <div style={{ position: 'relative', zIndex: 1, maxWidth: '600px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(4px)', color: 'white', padding: '0.4rem 1rem', borderRadius: '50px', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '1.25rem', border: '1px solid rgba(255,255,255,0.3)' }}>
                <span>🔥</span> Corporate Exclusives
              </div>
              <h2 style={{ color: 'white', fontSize: '2.5rem', fontWeight: 900, marginBottom: '0.75rem', lineHeight: 1.1 }}>
                Elevate Your Gifting Game.
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '0' }}>
                Unlock up to <strong style={{ color: 'white', fontSize: '1.15rem' }}>30% OFF</strong> on bulk orders above 200 units. Branded tech kits, luxury hampers, and custom apparel delivered nationwide.
              </p>
            </div>

            <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'center', flexShrink: 0 }}>
              <Link to="/corporate" style={{
                background: 'white', color: '#FF6A00', padding: '1.1rem 2.5rem', borderRadius: '50px',
                fontWeight: 800, fontSize: '1.05rem', whiteSpace: 'nowrap',
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                boxShadow: '0 8px 24px rgba(0,0,0,0.15)', transition: 'all 0.2s', textDecoration: 'none'
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                Claim Bulk Discount <ArrowRight size={18} />
              </Link>
              <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.8rem', fontWeight: 500 }}>No upfront payment required</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FEATURED PRODUCTS ─── */}
      <section className="section" style={{ background: '#F7F8FA' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
            <div>
              <p className="section-label"><TrendingUp size={14} style={{ display: 'inline', marginRight: '4px' }} /> Trending</p>
              <h2 className="section-title">Featured Products</h2>
            </div>
            <Link to="/b2c" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#FF6A00', fontWeight: 600, fontSize: '0.95rem' }}>
              All Products <ChevronRight size={18} />
            </Link>
          </div>
          <div className="grid-4">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="section" style={{ background: 'white' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <p className="section-label">Reviews</p>
            <h2 className="section-title">What our customers say</h2>
          </div>
          <div className="grid-3">
            {[
              { name: 'Rahul Mehta', role: 'HR Manager, TechCorp', review: 'Ordered 500 branded T-shirts for our annual event. The quality was outstanding and delivery was on time!', rating: 5 },
              { name: 'Priya Sharma', role: 'Procurement Lead, Infosys', review: 'GiftCorp made our bulk gifting process effortless. The vendor selection is top-notch.', rating: 5 },
              { name: 'Aditya Kumar', role: 'Founder, StartupHub', review: 'Great range of products and seamless ordering. The custom branding option is a game-changer.', rating: 4 },
            ].map((t, i) => (
              <div key={i} className="card" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1rem', color: '#F59E0B' }}>
                  {Array(t.rating).fill(0).map((_, j) => <Star key={j} size={16} fill="#F59E0B" />)}
                </div>
                <p style={{ color: '#374151', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>"{t.review}"</p>
                <div>
                  <p style={{ fontWeight: 700, fontSize: '0.95rem' }}>{t.name}</p>
                  <p style={{ fontSize: '0.82rem', color: '#9CA3AF' }}>{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHY CHOOSE US ─── */}
      <section style={{ background: 'linear-gradient(135deg, #1A1A2E 0%, #16213E 60%, #0F3460 100%)', padding: '3.5rem 0', position: 'relative', overflow: 'hidden' }}>
        {/* Decorative glow orbs */}
        <div style={{ position: 'absolute', top: -60, left: '10%', width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,106,0,0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -40, right: '15%', width: 160, height: 160, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,160,50,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <p style={{ fontSize: '0.75rem', fontWeight: 700, color: '#FF6A00', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '0.4rem' }}>Why GiftCorp</p>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'white' }}>Everything you need, all in one place</h2>
          </div>

          <div className="feature-grid">
            {[
              { icon: ShieldCheck, title: 'Verified Vendors', desc: 'All vendors are KYC-verified for quality assurance', color: '#FF6A00', glow: 'rgba(255,106,0,0.3)' },
              { icon: Truck,        title: 'Fast Delivery',   desc: 'Pan-India delivery within 5–7 business days',   color: '#3B82F6', glow: 'rgba(59,130,246,0.3)' },
              { icon: RotateCcw,   title: 'Easy Returns',    desc: '7-day hassle-free return policy guaranteed',    color: '#10B981', glow: 'rgba(16,185,129,0.3)' },
              { icon: Headphones,  title: '24/7 Support',    desc: 'Dedicated support for all your gifting needs',  color: '#A855F7', glow: 'rgba(168,85,247,0.3)' },
            ].map(({ icon: Icon, title, desc, color, glow }) => (
              <div key={title}
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 16, padding: '1.75rem 1.5rem', textAlign: 'center', transition: 'all 0.25s', cursor: 'default', backdropFilter: 'blur(8px)' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = `0 20px 40px ${glow}`; e.currentTarget.style.borderColor = color; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
              >
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: `${color}22`, border: `2px solid ${color}55`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.1rem', boxShadow: `0 0 20px ${glow}` }}>
                  <Icon size={28} color={color} />
                </div>
                <p style={{ fontWeight: 800, fontSize: '1rem', color: 'white', marginBottom: '0.5rem' }}>{title}</p>
                <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ─── CTA STRIP ─── */}
      <section style={{ background: '#1A1A2E', padding: '4rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ color: 'white', fontSize: '2rem', marginBottom: '1rem' }}>Ready to start gifting?</h2>
          <p style={{ color: '#9CA3AF', marginBottom: '2rem' }}>Join 50,000+ happy customers who trust GiftCorp for every occasion.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/b2c" className="btn btn-primary" style={{ padding: '0.9rem 2rem' }}>Shop Now</Link>
            <Link to="/auth" className="btn" style={{ padding: '0.9rem 2rem', background: 'rgba(255,255,255,0.08)', color: 'white', border: '1px solid rgba(255,255,255,0.15)' }}>Create Account</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

