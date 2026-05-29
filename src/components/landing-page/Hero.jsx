import React from 'react';
import { ArrowRight, MessageSquare, ShieldCheck, CreditCard, Sparkles } from 'lucide-react';
import orsHeroMockup from '../../assets/ors-hero-mockup.png';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          {/* Hero Content Left */}
          <div className="hero-content">
            <div className="hero-tag animate-hero-fade" style={{ color: 'var(--color-warm)', backgroundColor: 'var(--color-warm-light)' }}>
              <Sparkles size={12} style={{ marginRight: '4px' }} />
              Dibuat Khusus Untuk UMKM Indonesia 🇮🇩
            </div>
            
            <h1 className="hero-title animate-hero-fade animate-delay-1">
              Catat Penjualan Rapi, Usaha UMKM Makin Maju
            </h1>
            
            <p className="hero-subtitle animate-hero-fade animate-delay-2">
              Kelola kasir toko, terima pembayaran QRIS otomatis, dan pantau stok barang Anda langsung dari HP atau laptop. Orion Retail System (ORS) hadir sebagai aplikasi kasir cloud paling bersahabat dan andal.
            </p>
            
            <div className="hero-actions animate-hero-fade animate-delay-3">
              <a href="#kontak" className="btn-warm">
                Mulai Coba Gratis
                <ArrowRight size={16} />
              </a>
              <a href="#kontak" className="btn-secondary">
                <MessageSquare size={16} style={{ marginRight: '4px' }} />
                Tanya Spesialis Kami
              </a>
            </div>

            {/* Sub-Hero Quick Trusts */}
            <div className="hero-trusts animate-hero-fade animate-delay-3" style={{ display: 'flex', gap: '1.5rem', marginTop: '2rem', flexWrap: 'wrap' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)', fontWeight: '500' }}>
                <ShieldCheck size={16} color="var(--color-accent)" /> Tanpa Biaya Tersembunyi
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)', fontWeight: '500' }}>
                <CreditCard size={16} color="var(--color-accent)" /> Dukung QRIS & E-Wallet
              </span>
            </div>
          </div>

          {/* Hero Mockup Right */}
          <div className="hero-visual animate-hero-fade animate-delay-3">
            <div className="hero-visual-wrapper" style={{ border: '4px solid var(--color-warm-light)' }}>
              <img 
                src={orsHeroMockup} 
                alt="Orion Retail System (ORS) Cloud POS Dashboard Mockup" 
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
