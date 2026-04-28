import React, { useState } from 'react';
import { User, Building2, Store, ShieldCheck, ArrowRight, Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const roles = [
  { id: 'b2c', title: 'Individual Buyer', desc: 'Shop for premium corporate gifts.', icon: <User size={28} />, color: '#FF6A00', bg: '#FFF3EC', path: '/b2c' },
  { id: 'corporate', title: 'Corporate B2B', desc: 'Bulk purchasing with custom branding.', icon: <Building2 size={28} />, color: '#10B981', bg: '#ECFDF5', path: '/corporate' },
  { id: 'vendor', title: 'Vendor', desc: 'Sell your products to corporates.', icon: <Store size={28} />, color: '#3B82F6', bg: '#EFF6FF', path: '/vendor' },
  { id: 'admin', title: 'Admin', desc: 'Platform management & oversight.', icon: <ShieldCheck size={28} />, color: '#8B5CF6', bg: '#F5F3FF', path: '/admin' },
];

const Auth = () => {
  const [role, setRole] = useState(null);
  const [step, setStep] = useState(1);
  const [otp, setOtp] = useState(['', '', '', '']);
  const navigate = useNavigate();

  const handleOtpChange = (index, val) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...otp];
    next[index] = val;
    setOtp(next);
    if (val && index < 3) document.getElementById(`otp-${index + 1}`)?.focus();
  };

  return (
    <div style={{ minHeight: '100vh', background: '#F7F8FA', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 1rem' }}>
      <div style={{ width: '100%', maxWidth: '860px' }}>
        {step === 1 ? (
          <div>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
                <div style={{ width: '48px', height: '48px', background: '#FF6A00', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Package size={24} color="white" />
                </div>
              </div>
              <h1 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Welcome to <span style={{ color: '#FF6A00' }}>GiftCorp</span></h1>
              <p style={{ color: '#6B7280' }}>Select your account type to continue</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: '1.25rem' }}>
              {roles.map(r => (
                <div
                  key={r.id}
                  onClick={() => { setRole(r); setStep(2); }}
                  style={{
                    background: 'white', borderRadius: '14px', padding: '1.75rem 1.5rem', textAlign: 'center',
                    cursor: 'pointer', border: '2px solid #E5E7EB', transition: 'all 0.25s'
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = r.color; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 28px rgba(0,0,0,0.08)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#E5E7EB'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
                >
                  <div style={{ width: '56px', height: '56px', background: r.bg, borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem', color: r.color }}>
                    {r.icon}
                  </div>
                  <h3 style={{ fontSize: '1rem', marginBottom: '0.4rem' }}>{r.title}</h3>
                  <p style={{ fontSize: '0.82rem', color: '#9CA3AF' }}>{r.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ maxWidth: '400px', margin: '0 auto' }}>
            <button onClick={() => setStep(1)} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#6B7280', fontWeight: 600, marginBottom: '2rem' }}>
              ← Back
            </button>
            <div style={{ background: 'white', borderRadius: '16px', padding: '2.5rem', border: '1px solid #E5E7EB', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
              <div style={{ width: '52px', height: '52px', background: role.bg, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: role.color, marginBottom: '1.5rem' }}>{role.icon}</div>
              <h2 style={{ fontSize: '1.4rem', marginBottom: '0.4rem' }}>Login as {role.title}</h2>
              <p style={{ color: '#9CA3AF', marginBottom: '2rem', fontSize: '0.9rem' }}>Enter your details to access your account</p>

              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.5rem', color: '#374151' }}>Email or Phone</label>
                <input className="input" type="text" placeholder="Enter your email or phone number" />
              </div>
              <div style={{ marginBottom: '1.75rem' }}>
                <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.5rem', color: '#374151' }}>OTP Verification</label>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  {otp.map((val, i) => (
                    <input
                      key={i} id={`otp-${i}`} type="text" maxLength={1} value={val}
                      onChange={e => handleOtpChange(i, e.target.value)}
                      style={{
                        width: '100%', aspectRatio: '1', textAlign: 'center', fontSize: '1.3rem', fontWeight: 800,
                        border: '2px solid #E5E7EB', borderRadius: '10px', background: '#F7F8FA', color: '#1A1A2E', outline: 'none',
                        transition: 'border 0.2s'
                      }}
                      onFocus={e => e.currentTarget.style.borderColor = role.color}
                      onBlur={e => e.currentTarget.style.borderColor = '#E5E7EB'}
                    />
                  ))}
                </div>
              </div>
              <button
                onClick={() => navigate(role.path)}
                style={{ width: '100%', padding: '0.85rem', background: '#FF6A00', color: 'white', borderRadius: '10px', fontWeight: 700, fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', transition: 'all 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.background = '#E55F00'}
                onMouseLeave={e => e.currentTarget.style.background = '#FF6A00'}
              >
                Verify & Continue <ArrowRight size={18} />
              </button>
              <p style={{ textAlign: 'center', marginTop: '1.25rem', fontSize: '0.85rem', color: '#9CA3AF' }}>
                Don't have an account?{' '}
                <span style={{ color: '#FF6A00', fontWeight: 700, cursor: 'pointer' }}>Sign Up Free</span>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Auth;
