import React from 'react';
import { Zap, TrendingUp, Eye, HeartHandshake, Rocket } from 'lucide-react';

export default function Keunggulan() {
  const points = [
    {
      icon: <Zap size={22} />,
      color: "var(--color-accent)",
      bg: "var(--color-accent-light)",
      title: "Kerja Lebih Cepat",
      desc: "Selesaikan antrean kasir 2x lebih kilat. Selamat tinggal salah hitung manual atau antrean menumpuk."
    },
    {
      icon: <TrendingUp size={22} />,
      color: "#059669",
      bg: "rgba(5, 150, 105, 0.08)",
      title: "Keuntungan Terpantau",
      desc: "Lihat grafik keuntungan bersih, omzet penjualan harian, & barang terlaris kapan saja tanpa delay."
    },
    {
      icon: <Eye size={22} />,
      color: "#D97706",
      bg: "rgba(217, 119, 6, 0.08)",
      title: "Kontrol Penuh Cabang",
      desc: "Pantau seluruh cabang toko atau reseller Anda di kota mana saja langsung dari satu layar gawai."
    },
    {
      icon: <HeartHandshake size={22} />,
      color: "var(--color-warm)",
      bg: "var(--color-warm-light)",
      title: "Pendampingan Hangat",
      desc: "Tim support kami siap memandu proses setup awal, daftar QRIS, hingga training karyawan Anda sampai bisa."
    },
    {
      icon: <Rocket size={22} />,
      color: "#7C3AED",
      bg: "rgba(124, 58, 237, 0.08)",
      title: "Siap Tumbuh Besar",
      desc: "Infrastruktur handal yang siap menemani ekspansi bisnis Anda dari toko kecil hingga puluhan cabang."
    }
  ];

  return (
    <section className="section-bg-subtle">
      <div className="container">
        <h2 className="usp-section-title reveal" style={{ marginBottom: '4rem' }}>
          Mengapa Memilih Orion Retail System (ORS)?
        </h2>

        <div className="usp-grid reveal">
          {points.map((p, index) => (
            <div className="usp-card" key={index}>
              <div 
                className="usp-icon-circle"
                style={{ color: p.color, backgroundColor: p.bg }}
              >
                {p.icon}
              </div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
