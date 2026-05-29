import React from 'react';
import { Star } from 'lucide-react';

export default function Testimoni() {
  const testimonials = [
    {
      stars: 5,
      quote: "Sebelum pakai ORS, catat stok baju gamis & hijab pusing sekali. Sekarang semuanya rapi, kasir lancar, dan pelanggan senang bisa bayar pakai QRIS instan.",
      author: "Hj. Sarah M.",
      business: "Owner Humaira Hijab, Jakarta",
      initial: "SH"
    },
    {
      stars: 5,
      quote: "Sistem kasir awet dan andal. Laporan penjualan otomatis langsung terkirim ke HP saya tiap malam. Gak perlu repot rekap manual di excel lagi.",
      author: "Aditya Pratama",
      business: "Pemilik Kopi Selaras, Bandung",
      initial: "AP"
    },
    {
      stars: 5,
      quote: "Bantu kelola 3 cabang toko roti kami tanpa drama. Stok berkurang real-time di semua gerai secara akurat. Setup-nya gampang banget, tim ORS juga sigap membantu.",
      author: "Dewi Lestari",
      business: "Pemilik Sari Rasa Bakery, Surabaya",
      initial: "DL"
    }
  ];

  return (
    <section className="testimonials-section section-bg-base">
      <div className="container">
        {/* Section Header */}
        <div className="section-header reveal">
          <span className="section-tag" style={{ color: 'var(--color-warm)', backgroundColor: 'var(--color-warm-light)' }}>
            Cerita Sukses UMKM
          </span>
          <h2>Tumbuh Bersama Orion Retail System</h2>
          <p>
            Dengarkan langsung cerita para pelaku usaha mikro, kecil, dan menengah yang berhasil merapikan pembukuan dan mendongkrak penjualan mereka.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="testimonials-grid reveal">
          {testimonials.map((t, index) => (
            <div className="testimonial-card" key={index}>
              <div>
                <div className="testimonial-stars">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="testimonial-quote">"{t.quote}"</p>
              </div>

              <div className="testimonial-author">
                <div className="testimonial-avatar">
                  {t.initial}
                </div>
                <div className="testimonial-meta">
                  <h4>{t.author}</h4>
                  <p>{t.business}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
