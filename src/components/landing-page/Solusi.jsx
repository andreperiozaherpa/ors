import React from 'react';
import { Shirt, Store, Coffee, Sparkles, HeartPulse, ChefHat } from 'lucide-react';
import orsAnalyticsMockup from '../../assets/ors-analytics-mockup.png';

export default function Solusi() {
  const industries = [
    { name: "Toko Busana & Hijab", icon: <Shirt size={16} />, color: "var(--color-warm)" },
    { name: "Kedai Kopi & F&B", icon: <Coffee size={16} />, color: "var(--color-accent)" },
    { name: "Minimarket & Toko Kelontong", icon: <Store size={16} />, color: "#059669" },
    { name: "Kecantikan & Butik", icon: <Sparkles size={16} />, color: "#7C3AED" },
    { name: "Apotek & Toko Obat", icon: <HeartPulse size={16} />, color: "#E11D48" },
    { name: "Usaha Kuliner / Bakery", icon: <ChefHat size={16} />, color: "#C2410C" }
  ];

  return (
    <section id="solusi" className="section-bg-base">
      <div className="container">
        <div className="solutions-grid reveal">
          {/* Left Column: Info & Pills */}
          <div className="solutions-left">
            <div className="section-header" style={{ textAlign: 'left', margin: '0 0 2rem 0', maxWidth: '100%' }}>
              <span className="section-tag" style={{ color: 'var(--color-warm)', backgroundColor: 'var(--color-warm-light)' }}>
                Solusi Bisnis Kakak
              </span>
              <h2>Cocok untuk Berbagai Jenis Usaha UMKM</h2>
            </div>
            
            <p>
              Apapun bidang usaha yang Kakak jalani, Orion Retail System (ORS) dapat disesuaikan dengan mudah untuk mencatat penjualan harian, menghitung stok secara otomatis, dan menerima pembayaran digital instan.
            </p>
            
            <p style={{ marginBottom: '2.5rem' }}>
              <strong>Pernyataan Kemitraan:</strong> ORS bangga menjadi bagian dari digitalisasi toko fashion, hijab, kelontong, dan kuliner di Indonesia. Namun, perlu dicatat bahwa ORS murni merupakan <strong>penyedia aplikasi sistem kasir dan laporan keuangan online (B2B SaaS)</strong>.
            </p>

            {/* Industries Pills Grid */}
            <div className="solutions-pills">
              {industries.map((ind, index) => (
                <div 
                  className="solution-pill" 
                  key={index} 
                  style={{ border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}
                >
                  <span style={{ color: ind.color, display: 'inline-flex', alignItems: 'center' }}>
                    {ind.icon}
                  </span>
                  <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>{ind.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Visual Dashboard Mockup */}
          <div className="solutions-right">
            <div className="solutions-showcase-card" style={{ border: '4px solid var(--color-warm-light)' }}>
              <img 
                src={orsAnalyticsMockup} 
                alt="Orion Retail System (ORS) Merchant Sales Report Dashboard" 
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
