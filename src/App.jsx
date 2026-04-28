import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Auth from './pages/Auth';
import VendorDashboard from './pages/vendor/VendorDashboard';
import CorporateFlow from './pages/corporate/CorporateFlow';
import B2CStore from './pages/b2c/B2CStore';
import AdminPanel from './pages/admin/AdminPanel';

function App() {
  return (
    <Router>
      <Navbar />
      <main style={{ minHeight: '100vh' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/vendor/*" element={<VendorDashboard />} />
          <Route path="/corporate/*" element={<CorporateFlow />} />
          <Route path="/b2c/*" element={<B2CStore />} />
          <Route path="/admin/*" element={<AdminPanel />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
