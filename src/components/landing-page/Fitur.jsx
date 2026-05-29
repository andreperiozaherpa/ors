import React from 'react';
import { 
  Cloud, 
  Layers, 
  Package, 
  BarChart3, 
  LayoutDashboard, 
  CreditCard, 
  FileCheck, 
  ShieldCheck 
} from 'lucide-react';

export default function Fitur() {
  const listFitur = [
    {
      icon: <Cloud size={22} />,
      color: "var(--color-accent)", // Sapphire Blue
      bg: "var(--color-accent-light)",
      title: "Kasir Online (Cloud POS)",
      desc: "Transaksi penjualan dicatat otomatis di cloud. Toko mati lampu? Transaksi tetap aman tersimpan."
    },
    {
      icon: <Layers size={22} />,
      color: "var(--color-warm)", // Burnt Terracotta
      bg: "var(--color-warm-light)",
      title: "Pantau Multi-Cabang",
      desc: "Punya lebih dari 1 gerai? Kelola semua stok, harga produk, dan laporan omzet dari satu HP saja."
    },
    {
      icon: <Package size={22} />,
      color: "#059669", // Emerald Green
      bg: "rgba(5, 150, 105, 0.08)",
      title: "Catatan Stok Otomatis",
      desc: "Lacak jumlah barang masuk-keluar secara real-time. Dapatkan pengingat otomatis saat barang hampir habis."
    },
    {
      icon: <BarChart3 size={22} />,
      color: "#D97706", // Gold Yellow
      bg: "rgba(217, 119, 6, 0.08)",
      title: "Laporan Keuntungan Bersih",
      desc: "Tidak perlu kalkulator lagi. Laporan profit penjualan harian dan bulanan langsung terhitung otomatis."
    },
    {
      icon: <LayoutDashboard size={22} />,
      color: "#7C3AED", // Violet
      bg: "rgba(124, 58, 237, 0.08)",
      title: "Dashboard Bisnis Ramah",
      desc: "Tampilan grafik penjualan yang sangat ringkas dan mudah dipahami, bahkan untuk pemula sekalipun."
    },
    {
      icon: <CreditCard size={22} />,
      color: "#2563EB", // Blue
      bg: "rgba(37, 99, 235, 0.08)",
      title: "Terima Semua Pembayaran QRIS",
      desc: "Pelanggan bisa langsung scan QRIS pakai GoPay, OVO, ShopeePay, Dana, hingga Mobile Banking apa saja."
    },
    {
      icon: <FileCheck size={22} />,
      color: "#EA580C", // Orange-Red
      bg: "rgba(234, 88, 12, 0.08)",
      title: "Pencairan Dana Lancar",
      desc: "Uang hasil transaksi nontunai (QRIS) ditransfer terjadwal langsung ke rekening bank kesayangan Anda."
    },
    {
      icon: <ShieldCheck size={22} />,
      color: "#059669", // Green
      bg: "rgba(5, 150, 105, 0.08)",
      title: "Keamanan Setara Bank",
      desc: "Seluruh data transaksi dan informasi data pelanggan Anda dilindungi dengan enkripsi ketat."
    }
  ];

  return (
    <section id="fitur" className="section-bg-base">
      <div className="container">
        {/* Section Header */}
        <div className="section-header reveal">
          <span className="section-tag" style={{ color: 'var(--color-warm)', backgroundColor: 'var(--color-warm-light)' }}>
            Fitur Paling Lengkap
          </span>
          <h2>Kelola Toko Tanpa Ribet</h2>
          <p>
            Semua alat bantu yang Anda butuhkan untuk mencatat keuangan, melacak barang, dan melayani pelanggan dengan cepat kini ada di dalam satu aplikasi kasir yang praktis.
          </p>
        </div>

        {/* Features Cards Grid */}
        <div className="features-grid reveal">
          {listFitur.map((fitur, index) => (
            <div className="feature-card" key={index}>
              <div 
                className="feature-icon-wrapper" 
                style={{ color: fitur.color, backgroundColor: fitur.bg }}
              >
                {fitur.icon}
              </div>
              <h3>{fitur.title}</h3>
              <p>{fitur.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
