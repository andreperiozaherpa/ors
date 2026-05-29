import React from 'react';

export default function StatsBanner() {
  const stats = [
    { value: "500+", label: "UMKM Aktif Bergabung" },
    { value: "Rp 2,4 M+", label: "Transaksi Aman Diproses" },
    { value: "99,9%", label: "Uptime Sistem Ritel" },
    { value: "< 2 Menit", label: "Waktu Setup Akun" }
  ];

  return (
    <div className="stats-banner">
      <div className="container">
        <div className="stats-grid reveal">
          {stats.map((stat, index) => (
            <div className="stat-item" key={index}>
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
