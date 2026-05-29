import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  LogOut, 
  Store, 
  TrendingUp, 
  Users, 
  CreditCard, 
  MonitorPlay,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import orsLogo from '../../assets/ors-logo.png';

/**
 * Premium Placeholder for Protected Merchant Dashboard.
 * Integrates directly with AuthContext for secure user rendering and logout operations.
 */
export default function DashboardPage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    if (window.confirm('Apakah Anda yakin ingin keluar dari portal Kasir?')) {
      await logout();
      navigate('/', { replace: true });
    }
  };

  // Mock statistics for the B2B dashboard
  const stats = [
    { title: 'Total Omzet (Hari Ini)', value: 'Rp 4.820.000', icon: <TrendingUp size={20} />, change: '+12.4% vs kemarin', color: 'var(--color-warm)' },
    { title: 'Jumlah Transaksi', value: '42 Transaksi', icon: <CreditCard size={20} />, change: 'Rata-rata Rp 114.700', color: '#059669' },
    { title: 'Karyawan Aktif Shift', value: '3 Kasir', icon: <Users size={20} />, change: 'Shift Pagi & Siang', color: '#7C3AED' },
  ];

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-bg-subtle)', fontFamily: 'var(--font-family-body)' }}>
      {/* 1. Header Navigation Bar */}
      <header style={{
        backgroundColor: '#172338', // Deep Midnight Navy
        color: '#FFFFFF',
        padding: '1rem 2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: 'var(--shadow-md)',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <img src={orsLogo} alt="ORS Logo" style={{ height: '35px', filter: 'brightness(0) invert(1)' }} />
          <nav style={{ display: 'flex', gap: '1.25rem', fontSize: '0.9rem', fontWeight: '500' }}>
            <Link to="/service/dashboard" style={{ color: 'var(--color-warm)', textDecoration: 'none', borderBottom: '2px solid var(--color-warm)', paddingBottom: '0.25rem' }}>Dashboard</Link>
            <Link to="/service/kasir" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Portal Kasir POS</Link>
          </nav>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{ textAlign: 'right', fontSize: '0.85rem' }}>
            <p style={{ fontWeight: '600' }}>{user?.name || 'Mitra Merchant'}</p>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' }}>{user?.businessName || 'Butik Toko'}</p>
          </div>
          <button 
            onClick={handleLogout}
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              border: 'none',
              color: '#FFFFFF',
              padding: '0.5rem 1rem',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.85rem',
              fontWeight: '600',
              transition: 'var(--transition-smooth)'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'}
          >
            <LogOut size={15} />
            Keluar
          </button>
        </div>
      </header>

      {/* 2. Main Dashboard Content Grid */}
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '2.5rem 1.5rem' }}>
        {/* Welcome Section */}
        <section style={{ 
          backgroundColor: '#FFFFFF', 
          borderRadius: 'var(--radius-md)', 
          padding: '2rem', 
          boxShadow: 'var(--shadow-sm)',
          border: '1px solid var(--color-border)',
          marginBottom: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-warm)', fontWeight: '600', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
              <ShieldCheck size={18} />
              <span>Merchant Terverifikasi</span>
            </div>
            <h1 style={{ fontFamily: 'var(--font-family-display)', color: '#172338', fontSize: '2rem', fontWeight: '800', marginBottom: '0.5rem', letterSpacing: '-0.02em' }}>
              Halo, {user?.name || 'Kakak Mitra'}! 👋
            </h1>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>
              Selamat datang kembali di panel administrasi pusat <strong>{user?.businessName || 'Bisnis Anda'}</strong>. Pantau metrik penjualan ritel Kakak hari ini.
            </p>
          </div>
          <div>
            <Link 
              to="/service/kasir" 
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                backgroundColor: 'var(--color-warm)',
                color: '#FFFFFF',
                padding: '0.8rem 1.5rem',
                borderRadius: '10px',
                fontWeight: '600',
                textDecoration: 'none',
                boxShadow: '0 4px 12px rgba(188,162,128,0.2)',
                transition: 'var(--transition-smooth)'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#A38C69'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--color-warm)'}
            >
              <MonitorPlay size={16} />
              Buka Portal Kasir POS
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        {/* Dynamic Metric Cards */}
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
          {stats.map((stat, idx) => (
            <div key={idx} style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 'var(--radius-md)',
              padding: '1.75rem',
              boxShadow: 'var(--shadow-sm)',
              border: '1px solid var(--color-border)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start'
            }}>
              <div>
                <span style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', fontWeight: '600' }}>{stat.title}</span>
                <h3 style={{ fontSize: '1.85rem', fontWeight: '800', color: '#172338', margin: '0.5rem 0 0.25rem 0', fontFamily: 'var(--font-family-display)' }}>{stat.value}</h3>
                <span style={{ fontSize: '0.8rem', color: stat.color === '#059669' ? '#059669' : 'var(--color-text-muted)', fontWeight: '500' }}>{stat.change}</span>
              </div>
              <div style={{
                backgroundColor: 'var(--color-bg-subtle)',
                color: stat.color,
                padding: '0.75rem',
                borderRadius: '10px',
                display: 'inline-flex'
              }}>
                {stat.icon}
              </div>
            </div>
          ))}
        </section>

        {/* Warning Notification: Mock/Development status */}
        <section style={{
          backgroundColor: '#F7F4EB',
          border: '1px solid rgba(188, 162, 128, 0.3)',
          borderRadius: 'var(--radius-md)',
          padding: '1.5rem',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '1rem',
          color: '#8A6D3B'
        }}>
          <Store size={24} style={{ color: 'var(--color-warm)', flexShrink: 0, marginTop: '0.15rem' }} />
          <div>
            <h4 style={{ fontWeight: '700', fontSize: '0.95rem', color: '#6A5025', marginBottom: '0.25rem' }}>Modul Portal Merchant & Manajemen Stok Aktif</h4>
            <p style={{ fontSize: '0.88rem', lineHeight: '1.5', color: '#7E6336' }}>
              Saat ini Kakak berada pada mode demonstrasi interaktif. Seluruh data transaksi di atas merupakan data simulasi visual frontend. Ketika integrasi endpoint API backend Laravel diaktifkan, data ini akan sinkron secara real-time dengan basis data toko ritel Kakak.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
