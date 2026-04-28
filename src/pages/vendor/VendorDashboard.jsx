import React, { useState } from 'react';
import { Store, Package, BarChart3, AlertCircle, Plus, CheckCircle, TrendingUp, ArrowUp } from 'lucide-react';

const VendorDashboard = () => {
  const [vendorStatus, setVendorStatus] = useState('pending');

  const stats = [
    { label: 'Total Sales', value: '₹4,50,000', change: '+18%', icon: <TrendingUp size={20} />, color: '#FF6A00', bg: '#FFF3EC' },
    { label: 'Active Products', value: '12', change: '+3', icon: <Package size={20} />, color: '#10B981', bg: '#ECFDF5' },
    { label: 'Pending Orders', value: '5', change: '-2', icon: <AlertCircle size={20} />, color: '#F59E0B', bg: '#FFFBEB' },
  ];

  const orders = [
    { id: '#ORD-9921', client: 'Google India', qty: '500', status: 'Processing', total: '₹1,25,000' },
    { id: '#ORD-9842', client: 'Microsoft', qty: '200', status: 'Shipped', total: '₹45,000' },
    { id: '#ORD-9711', client: 'Amazon India', qty: '1000', status: 'Delivered', total: '₹2,50,000' },
  ];

  const statusStyle = (s) => ({
    Processing: { bg: '#FFFBEB', color: '#D97706' },
    Shipped: { bg: '#EFF6FF', color: '#2563EB' },
    Delivered: { bg: '#ECFDF5', color: '#059669' },
  }[s] || {});

  if (vendorStatus === 'pending') {
    return (
      <div style={{ background: '#F7F8FA', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
        <div style={{ maxWidth: '480px', width: '100%', background: 'white', borderRadius: '16px', padding: '3rem', textAlign: 'center', border: '1px solid #E5E7EB', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
          <div style={{ width: '72px', height: '72px', background: '#FFF3EC', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem' }}>
            <Store size={36} color="#FF6A00" />
          </div>
          <h2 style={{ marginBottom: '0.75rem' }}>Vendor Verification Pending</h2>
          <p style={{ color: '#6B7280', marginBottom: '2rem', lineHeight: 1.7 }}>
            Your business documents are under review. Our team will verify your account within 24–48 hours.
          </p>
          <div style={{ padding: '0.85rem 1.5rem', background: '#FFFBEB', border: '1px solid #F59E0B', borderRadius: '10px', marginBottom: '2rem' }}>
            <span style={{ color: '#D97706', fontWeight: 700, fontSize: '0.9rem' }}>⏳ Status: Waiting for Approval</span>
          </div>
          <button onClick={() => setVendorStatus('approved')} style={{ width: '100%', padding: '0.85rem', background: '#FF6A00', color: 'white', borderRadius: '10px', fontWeight: 700, fontSize: '0.95rem' }}>
            Simulate Approval (Demo)
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F7F8FA' }}>
      {/* Sidebar */}
      <aside style={{ width: '260px', background: 'white', borderRight: '1px solid #E5E7EB', padding: '2rem 1.25rem', flexShrink: 0 }}>
        <div style={{ marginBottom: '2.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid #E5E7EB' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '40px', height: '40px', background: '#FFF3EC', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Store size={20} color="#FF6A00" />
            </div>
            <div>
              <p style={{ fontWeight: 700, fontSize: '0.95rem' }}>Premium Gifts Co.</p>
              <p style={{ fontSize: '0.75rem', color: '#10B981' }}>● Live & Approved</p>
            </div>
          </div>
        </div>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          {[
            { label: 'Overview', icon: <BarChart3 size={18} />, active: true },
            { label: 'Products', icon: <Package size={18} /> },
            { label: 'Orders', icon: <AlertCircle size={18} /> },
            { label: 'Analytics', icon: <TrendingUp size={18} /> },
          ].map(item => (
            <button key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', borderRadius: '8px', fontWeight: 600, fontSize: '0.9rem', background: item.active ? '#FFF3EC' : 'transparent', color: item.active ? '#FF6A00' : '#6B7280', transition: 'all 0.2s' }}
              onMouseEnter={e => { if (!item.active) { e.currentTarget.style.background = '#F7F8FA'; e.currentTarget.style.color = '#374151'; }}}
              onMouseLeave={e => { if (!item.active) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#6B7280'; }}}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, padding: '2.5rem 3rem', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '1.5rem' }}>Vendor <span style={{ color: '#FF6A00' }}>Dashboard</span></h1>
            <p style={{ color: '#9CA3AF', fontSize: '0.9rem' }}>Monday, 28 April 2026</p>
          </div>
          <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', background: '#FF6A00', color: 'white', borderRadius: '10px', fontWeight: 700 }}>
            <Plus size={18} /> Add Product
          </button>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
          {stats.map(s => (
            <div key={s.label} style={{ background: 'white', borderRadius: '12px', padding: '1.5rem', border: '1px solid #E5E7EB' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div style={{ width: '40px', height: '40px', background: s.bg, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color }}>{s.icon}</div>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', color: '#10B981', fontSize: '0.82rem', fontWeight: 700 }}><ArrowUp size={12} />{s.change}</span>
              </div>
              <p style={{ color: '#9CA3AF', fontSize: '0.85rem' }}>{s.label}</p>
              <p style={{ fontSize: '1.6rem', fontWeight: 800 }}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Orders Table */}
        <div style={{ background: 'white', borderRadius: '12px', border: '1px solid #E5E7EB', overflow: 'hidden' }}>
          <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #E5E7EB', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1rem' }}>Recent Bulk Orders</h3>
            <button style={{ color: '#FF6A00', fontWeight: 600, fontSize: '0.85rem' }}>View All</button>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#F7F8FA' }}>
                {['Order ID', 'Client', 'Quantity', 'Status', 'Total'].map(h => (
                  <th key={h} style={{ padding: '0.85rem 1.25rem', textAlign: 'left', fontSize: '0.8rem', fontWeight: 700, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map((order, i) => {
                const s = statusStyle(order.status);
                return (
                  <tr key={order.id} style={{ borderTop: '1px solid #F3F4F6' }}>
                    <td style={{ padding: '1rem 1.25rem', fontWeight: 700, color: '#374151' }}>{order.id}</td>
                    <td style={{ padding: '1rem 1.25rem' }}>{order.client}</td>
                    <td style={{ padding: '1rem 1.25rem' }}>{order.qty} units</td>
                    <td style={{ padding: '1rem 1.25rem' }}>
                      <span style={{ padding: '4px 12px', borderRadius: '999px', fontSize: '0.78rem', fontWeight: 700, background: s.bg, color: s.color }}>{order.status}</span>
                    </td>
                    <td style={{ padding: '1rem 1.25rem', fontWeight: 700 }}>{order.total}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default VendorDashboard;
