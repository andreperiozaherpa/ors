import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import orsLogo from '../../assets/ors-logo-white.png';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="container">
          {/* Logo Brand */}
          <Link to="/" className="navbar-brand" style={{ display: 'flex', alignItems: 'center' }}>
            <img 
              src={orsLogo} 
              alt="Orion Retail System" 
              style={{ height: '42px', width: 'auto', objectFit: 'contain' }} 
            />
          </Link>

          {/* Desktop Navigation Links */}
          <ul className="navbar-links">
            <li><Link to="/">Beranda</Link></li>
            <li><a href="#fitur">Fitur</a></li>
            <li><a href="#solusi">Solusi</a></li>
            <li><a href="#tentang">Tentang</a></li>
            <li><a href="#kontak">Kontak</a></li>
          </ul>

          {/* Desktop Navigation Button Wrapper */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }} className="navbar-desktop-btn-wrapper">
            <Link 
              to="/login" 
              style={{ 
                color: 'rgba(255, 255, 255, 0.85)', 
                fontWeight: '500', 
                fontSize: '0.95rem',
                textDecoration: 'none',
                transition: 'var(--transition-smooth)'
              }}
              onMouseEnter={(e) => e.target.style.color = 'var(--color-warm)'}
              onMouseLeave={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.85)'}
            >
              Masuk
            </Link>
            <a href="#kontak" className="btn-secondary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}>
              Hubungi Kami
              <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button 
            className="navbar-mobile-toggle" 
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Sliding Navigation Menu */}
      <div className={`mobile-nav-menu ${mobileOpen ? 'open' : ''}`}>
        <Link to="/" onClick={() => setMobileOpen(false)}>Beranda</Link>
        <a href="#fitur" onClick={() => setMobileOpen(false)}>Fitur</a>
        <a href="#solusi" onClick={() => setMobileOpen(false)}>Solusi</a>
        <a href="#tentang" onClick={() => setMobileOpen(false)}>Tentang</a>
        <a href="#kontak" onClick={() => setMobileOpen(false)}>Kontak</a>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
          <Link 
            to="/login" 
            className="btn-secondary" 
            onClick={() => setMobileOpen(false)}
            style={{ width: '100%', color: 'var(--color-text-primary)', borderColor: 'var(--color-border)', textAlign: 'center' }}
          >
            Masuk Merchant
          </Link>
          <a 
            href="#kontak" 
            className="btn-primary" 
            onClick={() => setMobileOpen(false)}
            style={{ width: '100%' }}
          >
            Hubungi Kami
          </a>
        </div>
      </div>
    </>
  );
}
