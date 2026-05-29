import React from 'react';
import orsLogo from '../../assets/ors-logo-white.png';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        {/* Footer Top */}
        <div className="footer-top">
          {/* Brand Info */}
          <div className="footer-brand">
            <div className="footer-logo" style={{ display: 'flex', alignItems: 'center', marginBottom: '1.25rem' }}>
              <img 
                src={orsLogo} 
                alt="Orion Retail System" 
                style={{ height: '55px', width: 'auto', objectFit: 'contain' }} 
              />
            </div>
            <p style={{ color: '#A3A3A3', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
              Orion Retail System adalah penyedia teknologi ritel cloud POS dan platform management merchant berskala nasional.
            </p>
            <div className="footer-corporate">
              PT ORIGINAL INNOVATION DIGITAL<br />
              Equity Tower, Lantai 49, SCBD Lot 9<br />
              Jakarta Selatan, DKI Jakarta 12190
            </div>
          </div>

          {/* Nav Links Column */}
          <div className="footer-column">
            <h4>Navigasi Halaman</h4>
            <ul>
              <li><a href="#">Beranda</a></li>
              <li><a href="#fitur">Fitur Utama</a></li>
              <li><a href="#solusi">Sektor Solusi</a></li>
              <li><a href="#tentang">Tentang ORS</a></li>
              <li><a href="#kontak">Hubungi Kami</a></li>
            </ul>
          </div>

          {/* Legal Links Column */}
          <div className="footer-column">
            <h4>Layanan & Hukum</h4>
            <ul>
              <li><a href="#kebijakan">Kebijakan Privasi</a></li>
              <li><a href="#syarat">Syarat & Ketentuan Layanan</a></li>
              <li><a href="#settlement">Kebijakan Settlement</a></li>
              <li><a href="#keamanan">Keamanan Infrastruktur</a></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Orion Retail System (ORS). Hak Cipta Dilindungi.</p>
          <p className="footer-corporate" style={{ fontSize: '0.8rem', color: '#737373' }}>
            Powered by <strong>PT ORIGINAL INNOVATION DIGITAL</strong>
          </p>
          <div className="footer-bottom-links">
            <a href="#kebijakan">Kebijakan Privasi</a>
            <a href="#syarat">Syarat Layanan</a>
            <a href="#kontak">Kontak</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
