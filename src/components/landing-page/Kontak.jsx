import React, { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react';

export default function Kontak() {
  const [formData, setFormData] = useState({
    nama: '',
    namaBisnis: '',
    whatsapp: '',
    pesan: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.nama && formData.whatsapp) {
      setSubmitted(true);
    }
  };

  return (
    <section id="kontak" className="section-bg-base">
      <div className="container">
        <div className="contact-grid reveal">
          {/* Left Column: Direct Info & Corporate Address */}
          <div className="contact-info">
            <div className="section-header" style={{ textAlign: 'left', margin: '0 0 2rem 0', maxWidth: '100%' }}>
              <span className="section-tag" style={{ color: 'var(--color-warm)', backgroundColor: 'var(--color-warm-light)' }}>
                Hubungi Kami
              </span>
              <h2>Siap Tumbuh Bersama ORS?</h2>
            </div>
            <p style={{ marginBottom: '2.5rem' }}>
              Konsultasikan kebutuhan kasir digital Anda secara gratis dengan spesialis UMKM kami. Kami siap membantu membimbing pendaftaran QRIS, aktivasi POS, hingga demo aplikasi gratis langsung untuk Anda.
            </p>

            <div className="contact-channels">
              <div className="contact-channel-item">
                <div className="contact-channel-icon" style={{ color: 'var(--color-warm)', backgroundColor: 'var(--color-warm-light)' }}>
                  <Mail size={16} />
                </div>
                <div>
                  <h4>Dukungan Teknis & Kemitraan</h4>
                  <p>support@oriondigital.my.id</p>
                </div>
              </div>

              <div className="contact-channel-item">
                <div className="contact-channel-icon" style={{ color: 'var(--color-warm)', backgroundColor: 'var(--color-warm-light)' }}>
                  <Phone size={16} />
                </div>
                <div>
                  <h4>Layanan WhatsApp & Panggilan</h4>
                  <p>+62 822-8078-3843</p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Dynamic Form */}
          <div className="contact-form-wrapper" style={{ border: '3px solid var(--color-warm-light)' }}>
            {submitted ? (
              <div className="form-success-alert" style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                <CheckCircle2 size={48} color="#059669" style={{ margin: '0 auto 1.25rem auto' }} />
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>Terima Kasih, Kak {formData.nama}!</h3>
                <p style={{ fontSize: '0.95rem', lineHeight: '1.6', color: 'var(--color-text-secondary)' }}>
                  Pesan konsultasi untuk usaha <strong>{formData.namaBisnis || 'Bisnis Anda'}</strong> telah terkirim. Spesialis retail ORS akan segera menghubungi Kakak melalui WhatsApp atau panggilan telepon dalam 1x24 jam kerja untuk menjadwalkan demo gratis.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="nama">Nama Lengkap Kakak *</label>
                  <input 
                    type="text" 
                    id="nama" 
                    required 
                    placeholder="Contoh: Budi Santoso"
                    value={formData.nama}
                    onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="namaBisnis">Nama Toko / Usaha Anda</label>
                  <input 
                    type="text" 
                    id="namaBisnis" 
                    placeholder="Contoh: Toko Berkah Hijab, Kedai Kopi Kita"
                    value={formData.namaBisnis}
                    onChange={(e) => setFormData({ ...formData, namaBisnis: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="whatsapp">Nomor WhatsApp Aktif *</label>
                  <input 
                    type="tel" 
                    id="whatsapp" 
                    required 
                    placeholder="Contoh: 081234567890"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="pesan">Ceritakan Sedikit Kebutuhan Toko Kakak</label>
                  <textarea 
                    id="pesan" 
                    rows="4" 
                    placeholder="Contoh: Saya mau daftar QRIS untuk kedai kopi saya dan mau pakai mesin kasir tablet..."
                    value={formData.pesan}
                    onChange={(e) => setFormData({ ...formData, pesan: e.target.value })}
                  ></textarea>
                </div>

                <button type="submit" className="btn-warm" style={{ width: '100%', marginTop: '0.5rem' }}>
                  Jadwalkan Konsultasi Gratis
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
