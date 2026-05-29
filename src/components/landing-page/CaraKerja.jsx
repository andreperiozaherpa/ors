import React from 'react';
import { Store, Monitor, Cpu, BarChart2, Coins } from 'lucide-react';

export default function CaraKerja() {
  const steps = [
    {
      num: "01",
      icon: <Store size={22} />,
      title: "Merchant Ritel",
      desc: "Merchant lokal mengaktifkan sistem ORS di seluruh gerai toko fisik maupun online."
    },
    {
      num: "02",
      icon: <Monitor size={22} />,
      title: "ORS Cloud POS",
      desc: "Kasir menginput produk, mencetak struk, dan merekam transaksi harian secara instan."
    },
    {
      num: "03",
      icon: <Cpu size={22} />,
      title: "Integrasi Pembayaran",
      desc: "Sistem memproses transaksi melalui payment gateway aman secara real-time."
    },
    {
      num: "04",
      icon: <BarChart2 size={22} />,
      title: "Dashboard & Laporan",
      desc: "Data penjualan dikompilasi ke panel merchant hub untuk analisis performa cabang."
    },
    {
      num: "05",
      icon: <Coins size={22} />,
      title: "Settlement Merchant",
      desc: "Disbursement dana hasil transaksi ditransfer ke rekening bank merchant secara otomatis."
    }
  ];

  return (
    <section className="section-bg-subtle">
      <div className="container">
        {/* Section Header */}
        <div className="section-header reveal">
          <span className="section-tag">Alur Sistem</span>
          <h2>Bagaimana ORS Bekerja</h2>
          <p>
            Alur operasional teknologi merchant yang seamless dari kasir toko lokal hingga proses settlement otomatis di rekening bank Anda.
          </p>
        </div>

        {/* Workflow Pipeline */}
        <div className="workflow-pipeline reveal">
          {steps.map((step, index) => (
            <div className="workflow-step" key={index}>
              <div className="workflow-node">
                {step.icon}
              </div>
              <h4>{step.title}</h4>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
