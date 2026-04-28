import React, { useState } from 'react';
import { Upload, Package, CheckCircle, CreditCard, ChevronRight, ChevronLeft, Building2 } from 'lucide-react';

const products = [
  { id: 1, name: 'Premium Cotton T-Shirt', price: 250, moq: 50, image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&q=80' },
  { id: 2, name: 'Corporate Tech Kit', price: 1500, moq: 20, image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&q=80' },
  { id: 3, name: 'Leather Executive Diary', price: 450, moq: 100, image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&q=80' },
];

const steps = ['Select Product', 'Logo Upload', 'Packaging', 'Quantity', 'Payment', 'Confirm'];

const CorporateFlow = () => {
  const [step, setStep] = useState(1);
  const [order, setOrder] = useState({ product: null, logo: null, packaging: 'Standard Eco-friendly', quantity: 100 });

  const calcPrice = () => {
    if (!order.product) return 0;
    let base = order.product.price;
    if (order.quantity >= 500) base *= 0.8;
    else if (order.quantity >= 200) base *= 0.9;
    return Math.round(base * order.quantity);
  };

  const next = () => setStep(s => Math.min(s + 1, 6));
  const prev = () => setStep(s => Math.max(s - 1, 1));

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div>
            <h2 style={{ marginBottom: '0.5rem' }}>Select Product for Bulk Order</h2>
            <p style={{ color: '#6B7280', marginBottom: '2rem' }}>Choose a product to customize and order in bulk</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.5rem' }}>
              {products.map(p => (
                <div key={p.id}
                  onClick={() => { setOrder({ ...order, product: p }); next(); }}
                  style={{
                    background: 'white', borderRadius: '12px', overflow: 'hidden', cursor: 'pointer',
                    border: `2px solid ${order.product?.id === p.id ? '#FF6A00' : '#E5E7EB'}`,
                    transition: 'all 0.25s'
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#FF6A00'; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.1)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = order.product?.id === p.id ? '#FF6A00' : '#E5E7EB'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
                >
                  <img src={p.image} alt={p.name} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
                  <div style={{ padding: '1rem' }}>
                    <h3 style={{ fontSize: '1rem', marginBottom: '0.3rem' }}>{p.name}</h3>
                    <p style={{ color: '#FF6A00', fontWeight: 800, fontSize: '1.1rem' }}>₹{p.price}/unit</p>
                    <p style={{ fontSize: '0.8rem', color: '#9CA3AF', marginTop: '0.25rem' }}>MOQ: {p.moq} units</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 2:
        return (
          <div style={{ maxWidth: '520px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '0.5rem' }}>Upload Company Logo</h2>
            <p style={{ color: '#6B7280', marginBottom: '2rem' }}>Your branding will be printed/embossed on each unit</p>
            <div style={{ border: '2px dashed #E5E7EB', borderRadius: '12px', padding: '3rem', textAlign: 'center', background: '#F7F8FA', cursor: 'pointer', transition: 'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#FF6A00'; e.currentTarget.style.background = '#FFF3EC'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#E5E7EB'; e.currentTarget.style.background = '#F7F8FA'; }}
            >
              <Upload size={48} color="#FF6A00" style={{ margin: '0 auto 1rem' }} />
              <h3 style={{ marginBottom: '0.5rem' }}>Drag & Drop your logo here</h3>
              <p style={{ color: '#9CA3AF', marginBottom: '1.5rem' }}>PNG, SVG, or JPG (Max 5MB)</p>
              <input type="file" accept="image/*" onChange={e => setOrder({ ...order, logo: e.target.files[0] })} style={{ display: 'none' }} id="logo-upload" />
              <label htmlFor="logo-upload" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.7rem 1.5rem', background: '#FF6A00', color: 'white', borderRadius: '8px', fontWeight: 600, cursor: 'pointer' }}>
                <Upload size={16} /> Browse File
              </label>
            </div>
            {order.logo && <div style={{ marginTop: '1rem', padding: '0.75rem 1rem', background: '#ECFDF5', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle size={18} color="#10B981" /> <span style={{ color: '#059669', fontWeight: 600 }}>{order.logo.name}</span>
            </div>}
          </div>
        );
      case 3:
        return (
          <div style={{ maxWidth: '520px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '0.5rem' }}>Packaging Selection</h2>
            <p style={{ color: '#6B7280', marginBottom: '2rem' }}>Choose the packaging that suits your brand</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {['Standard Eco-friendly', 'Premium Gift Box', 'Luxury Wooden Case'].map(pkg => (
                <div key={pkg} onClick={() => setOrder({ ...order, packaging: pkg })} style={{
                  padding: '1.25rem 1.5rem', background: 'white', borderRadius: '10px', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  border: `2px solid ${order.packaging === pkg ? '#FF6A00' : '#E5E7EB'}`, transition: 'all 0.2s'
                }}>
                  <span style={{ fontWeight: 600 }}>{pkg}</span>
                  {order.packaging === pkg && <CheckCircle size={20} color="#FF6A00" />}
                </div>
              ))}
            </div>
          </div>
        );
      case 4:
        return (
          <div style={{ maxWidth: '520px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '0.5rem' }}>Set Quantity</h2>
            <p style={{ color: '#6B7280', marginBottom: '2rem' }}>Price automatically adjusts based on order volume</p>
            <div style={{ background: 'white', border: '1px solid #E5E7EB', borderRadius: '12px', padding: '2rem', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span style={{ fontSize: '1.5rem', fontWeight: 800 }}>{order.quantity} Units</span>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ color: '#9CA3AF', fontSize: '0.85rem' }}>Total Price</p>
                  <p style={{ fontSize: '1.5rem', fontWeight: 800, color: '#FF6A00' }}>₹{calcPrice().toLocaleString()}</p>
                </div>
              </div>
              <input type="range" min={order.product?.moq || 50} max={1000} step={10} value={order.quantity}
                onChange={e => setOrder({ ...order, quantity: parseInt(e.target.value) })}
                style={{ width: '100%', accentColor: '#FF6A00', height: '6px' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', fontSize: '0.8rem', color: '#9CA3AF' }}>
                <span>{order.product?.moq || 50}</span><span>1000</span>
              </div>
            </div>
            <div style={{ padding: '1rem 1.25rem', borderRadius: '10px', background: order.quantity >= 500 ? '#ECFDF5' : order.quantity >= 200 ? '#FFF3EC' : '#F7F8FA', border: `1px solid ${order.quantity >= 500 ? '#10B981' : order.quantity >= 200 ? '#FF6A00' : '#E5E7EB'}` }}>
              <p style={{ fontWeight: 600, color: order.quantity >= 500 ? '#059669' : order.quantity >= 200 ? '#FF6A00' : '#9CA3AF' }}>
                {order.quantity >= 500 ? '🔥 Maximum Bulk Discount: 20% OFF Applied!' : order.quantity >= 200 ? '✨ Bulk Discount: 10% OFF Applied!' : '💡 Order 200+ units to unlock 10% bulk discount'}
              </p>
            </div>
          </div>
        );
      case 5:
        return (
          <div style={{ maxWidth: '520px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '0.5rem' }}>Review & Pay</h2>
            <p style={{ color: '#6B7280', marginBottom: '2rem' }}>Confirm your order details before payment</p>
            <div style={{ background: 'white', border: '1px solid #E5E7EB', borderRadius: '12px', padding: '1.5rem', marginBottom: '1.5rem' }}>
              {[
                ['Product', order.product?.name],
                ['Quantity', `${order.quantity} units`],
                ['Packaging', order.packaging],
                ['Logo Branding', order.logo ? '✓ Included' : 'Skipped'],
              ].map(([label, value]) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid #F3F4F6' }}>
                  <span style={{ color: '#6B7280' }}>{label}</span>
                  <span style={{ fontWeight: 600 }}>{value}</span>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0 0', fontSize: '1.1rem', fontWeight: 800 }}>
                <span>Total</span>
                <span style={{ color: '#FF6A00' }}>₹{calcPrice().toLocaleString()}</span>
              </div>
            </div>
            <button onClick={next} style={{ width: '100%', padding: '1rem', background: '#FF6A00', color: 'white', borderRadius: '10px', fontWeight: 700, fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <CreditCard size={20} /> Pay ₹{calcPrice().toLocaleString()}
            </button>
          </div>
        );
      case 6:
        return (
          <div style={{ textAlign: 'center', padding: '3rem 0', maxWidth: '480px', margin: '0 auto' }}>
            <div style={{ width: '80px', height: '80px', background: '#ECFDF5', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem' }}>
              <CheckCircle size={40} color="#10B981" />
            </div>
            <h1 style={{ marginBottom: '1rem' }}>Order Confirmed!</h1>
            <p style={{ color: '#6B7280', marginBottom: '2.5rem' }}>
              Your bulk order for <strong>{order.quantity} units</strong> of <strong>{order.product?.name}</strong> has been placed. Our team will contact you within 24 hours.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button onClick={() => { setStep(1); setOrder({ product: null, logo: null, packaging: 'Standard Eco-friendly', quantity: 100 }); }}
                style={{ padding: '0.8rem 1.75rem', background: '#FF6A00', color: 'white', borderRadius: '8px', fontWeight: 700 }}>
                New Order
              </button>
              <button style={{ padding: '0.8rem 1.75rem', background: 'white', color: '#374151', border: '1px solid #E5E7EB', borderRadius: '8px', fontWeight: 700 }}>
                Track Shipment
              </button>
            </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div style={{ background: '#F7F8FA', minHeight: '100vh', paddingBottom: '4rem' }}>
      {/* Header */}
      <div style={{ background: 'white', borderBottom: '1px solid #E5E7EB', padding: '1.5rem 0' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '40px', height: '40px', background: '#ECFDF5', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Building2 size={20} color="#10B981" />
            </div>
            <div>
              <h2 style={{ fontSize: '1.1rem' }}>Corporate Bulk Ordering</h2>
              <p style={{ color: '#9CA3AF', fontSize: '0.82rem' }}>Step {step} of 6 — {steps[step - 1]}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingTop: '2.5rem' }}>
        {/* Progress Bar */}
        {step < 6 && (
          <div style={{ display: 'flex', gap: '4px', marginBottom: '3rem', maxWidth: '520px' }}>
            {steps.slice(0, 5).map((_, i) => (
              <div key={i} style={{ height: '5px', flex: 1, borderRadius: '4px', background: i < step ? '#FF6A00' : '#E5E7EB', transition: 'background 0.4s' }} />
            ))}
          </div>
        )}

        {renderStep()}

        {/* Nav Buttons */}
        {step > 1 && step < 5 && (
          <div style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '520px', margin: '2.5rem auto 0', flexWrap: 'wrap', gap: '1rem' }}>
            <button onClick={prev} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.7rem 1.5rem', background: 'white', border: '1px solid #E5E7EB', borderRadius: '8px', fontWeight: 600, color: '#374151' }}>
              <ChevronLeft size={18} /> Back
            </button>
            <button onClick={next} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.7rem 1.5rem', background: '#FF6A00', color: 'white', borderRadius: '8px', fontWeight: 700 }}>
              Continue <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CorporateFlow;
