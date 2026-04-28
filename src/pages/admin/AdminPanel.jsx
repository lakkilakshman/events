import React, { useState } from 'react';
import { ShieldCheck, Users, ShoppingBag, AlertTriangle, Check, X, TrendingUp, ArrowUp, BarChart3, Package } from 'lucide-react';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('vendors');
  const [vendors, setVendors] = useState([
    { id: 1, name: 'Global Crafts Ltd.', category: 'Handicrafts', date: '2026-04-28', status: 'pending' },
    { id: 2, name: 'TechGear Solutions', category: 'Electronics', date: '2026-04-27', status: 'pending' },
    { id: 3, name: 'EcoWear Apparel', category: 'Clothing', date: '2026-04-26', status: 'pending' },
  ]);

  const stats = [
    { label: 'Total Revenue', value: '₹2.4 Cr', change: '+12%', icon: <TrendingUp size={20} />, color: '#FF6A00', bg: '#FFF3EC' },
    { label: 'Active Vendors', value: '1,240', change: '+5%', icon: <Users size={20} />, color: '#10B981', bg: '#ECFDF5' },
    { label: 'Pending Reviews', value: '45', change: '-8%', icon: <ShieldCheck size={20} />, color: '#3B82F6', bg: '#EFF6FF' },
    { label: 'Total Orders', value: '8,420', change: '+23%', icon: <ShoppingBag size={20} />, color: '#8B5CF6', bg: '#F5F3FF' },
  ];

  const handleApprove = (id) => setVendors(vendors.map(v => v.id === id ? { ...v, status: 'approved' } : v));
  const handleReject = (id) => setVendors(vendors.map(v => v.id === id ? { ...v, status: 'rejected' } : v));

  const tabs = [
    { id: 'dashboard', label: 'Overview', icon: <BarChart3 size={17} /> },
    { id: 'vendors', label: 'Vendor Verification', icon: <Users size={17} /> },
    { id: 'products', label: 'Product Moderation', icon: <Package size={17} /> },
    { id: 'disputes', label: 'Disputes', icon: <AlertTriangle size={17} /> },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F7F8FA' }}>
      {/* Sidebar */}
      <aside style={{ width: '260px', background: 'white', borderRight: '1px solid #E5E7EB', padding: '2rem 1.25rem', flexShrink: 0 }}>
        <div style={{ marginBottom: '2.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid #E5E7EB' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '40px', height: '40px', background: '#F5F3FF', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ShieldCheck size={20} color="#8B5CF6" />
            </div>
            <div>
              <p style={{ fontWeight: 700, fontSize: '0.95rem' }}>Admin Panel</p>
              <p style={{ fontSize: '0.75rem', color: '#10B981' }}>● Super Administrator</p>
            </div>
          </div>
        </div>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
              display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', borderRadius: '8px',
              fontWeight: 600, fontSize: '0.9rem',
              background: activeTab === tab.id ? '#F5F3FF' : 'transparent',
              color: activeTab === tab.id ? '#8B5CF6' : '#6B7280',
              transition: 'all 0.2s'
            }}
              onMouseEnter={e => { if (activeTab !== tab.id) { e.currentTarget.style.background = '#F7F8FA'; e.currentTarget.style.color = '#374151'; }}}
              onMouseLeave={e => { if (activeTab !== tab.id) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#6B7280'; }}}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, padding: '2.5rem 3rem', overflowY: 'auto' }}>
        <div style={{ marginBottom: '2.5rem' }}>
          <h1 style={{ fontSize: '1.5rem' }}>Platform <span style={{ color: '#8B5CF6' }}>Control Center</span></h1>
          <p style={{ color: '#9CA3AF', fontSize: '0.9rem' }}>Monday, 28 April 2026</p>
        </div>

        {/* Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.25rem', marginBottom: '2.5rem' }}>
          {stats.map(s => (
            <div key={s.label} style={{ background: 'white', borderRadius: '12px', padding: '1.25rem', border: '1px solid #E5E7EB' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <div style={{ width: '38px', height: '38px', background: s.bg, borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color }}>{s.icon}</div>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', color: '#10B981', fontSize: '0.78rem', fontWeight: 700 }}><ArrowUp size={11} />{s.change}</span>
              </div>
              <p style={{ color: '#9CA3AF', fontSize: '0.8rem' }}>{s.label}</p>
              <p style={{ fontSize: '1.4rem', fontWeight: 800 }}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Vendor Queue */}
        <div style={{ background: 'white', borderRadius: '12px', border: '1px solid #E5E7EB', overflow: 'hidden' }}>
          <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #E5E7EB', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1rem' }}>Vendor Verification Queue</h3>
            <span style={{ padding: '4px 12px', background: '#FFFBEB', color: '#D97706', borderRadius: '999px', fontSize: '0.78rem', fontWeight: 700 }}>
              {vendors.filter(v => v.status === 'pending').length} Pending
            </span>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#F7F8FA' }}>
                {['Business Name', 'Category', 'Submitted', 'Status', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '0.85rem 1.25rem', textAlign: 'left', fontSize: '0.78rem', fontWeight: 700, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {vendors.map(vendor => (
                <tr key={vendor.id} style={{ borderTop: '1px solid #F3F4F6' }}>
                  <td style={{ padding: '1rem 1.25rem', fontWeight: 700 }}>{vendor.name}</td>
                  <td style={{ padding: '1rem 1.25rem', color: '#6B7280' }}>{vendor.category}</td>
                  <td style={{ padding: '1rem 1.25rem', color: '#6B7280', fontSize: '0.9rem' }}>{vendor.date}</td>
                  <td style={{ padding: '1rem 1.25rem' }}>
                    <span style={{
                      padding: '4px 12px', borderRadius: '999px', fontSize: '0.78rem', fontWeight: 700,
                      background: vendor.status === 'approved' ? '#ECFDF5' : vendor.status === 'rejected' ? '#FEF2F2' : '#FFFBEB',
                      color: vendor.status === 'approved' ? '#059669' : vendor.status === 'rejected' ? '#DC2626' : '#D97706'
                    }}>
                      {vendor.status === 'approved' ? '✓ Approved' : vendor.status === 'rejected' ? '✕ Rejected' : '⏳ Pending'}
                    </span>
                  </td>
                  <td style={{ padding: '1rem 1.25rem' }}>
                    {vendor.status === 'pending' && (
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button onClick={() => handleApprove(vendor.id)} style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', padding: '0.4rem 0.9rem', background: '#ECFDF5', color: '#059669', borderRadius: '6px', fontWeight: 700, fontSize: '0.82rem', border: '1px solid #A7F3D0' }}>
                          <Check size={14} /> Approve
                        </button>
                        <button onClick={() => handleReject(vendor.id)} style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', padding: '0.4rem 0.9rem', background: '#FEF2F2', color: '#DC2626', borderRadius: '6px', fontWeight: 700, fontSize: '0.82rem', border: '1px solid #FECACA' }}>
                          <X size={14} /> Reject
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default AdminPanel;
