import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  AlertCircle, 
  ShieldCheck, 
  Zap, 
  CheckCircle2 
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import orsLogo from '../../assets/ors-logo.png';

/**
 * Premium Merchant Login Page.
 * Styled using custom ORS design tokens for elite visual branding.
 */
export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('Alamat email wajib diisi.');
      return;
    }
    if (!password) {
      setError('Password wajib diisi.');
      return;
    }
    if (password.length < 8) {
      setError('Keamanan Password lemah. Gunakan minimal 8 karakter.');
      return;
    }

    setLoading(true);
    try {
      await login(email, password);
      // Success is handled by AuthContext, navigate to dashboard
      navigate('/service/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Gagal masuk. Periksa kembali email dan password Anda.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page-container">
      {/* Left Visual Side (Desktop only) - Ultra-Premium SaaS Branding */}
      <div className="auth-visual-side">
        <div className="auth-visual-content">
          {/* Logo Header */}
          <div className="auth-visual-header">
            <Link to="/" style={{ display: 'flex', alignItems: 'center' }}>
              <img 
                src={orsLogo} 
                alt="Orion Retail System Logo" 
                className="auth-visual-logo" 
              />
            </Link>
          </div>

          {/* Visual Product Highlights */}
          <div className="auth-visual-body">
            <h2 className="auth-visual-title">
              Ekosistem POS Ritel Cloud <span>Modern & Tepercaya</span> untuk Kemajuan UMKM.
            </h2>
            <p style={{ color: 'rgba(255, 255, 255, 0.75)', fontSize: '1.05rem', lineHeight: '1.5' }}>
              Gabung bersama ribuan bisnis ritel, fashion, hijab, dan F&B yang tumbuh pesat menggunakan Orion Retail System.
            </p>

            <div className="auth-visual-features">
              <div className="auth-visual-feature-item">
                <span className="auth-visual-feature-icon">
                  <Zap size={16} />
                </span>
                <div className="auth-visual-feature-text">
                  <h4>Transaksi Kasir 10x Lebih Cepat</h4>
                  <p>Sistem pencatatan POS instan yang andal bahkan saat jam sibuk penjualan.</p>
                </div>
              </div>

              <div className="auth-visual-feature-item">
                <span className="auth-visual-feature-icon">
                  <CheckCircle2 size={16} />
                </span>
                <div className="auth-visual-feature-text">
                  <h4>Pembayaran QRIS Otomatis</h4>
                  <p>Terima pembayaran cashless langsung masuk rekening tanpa perlu konfirmasi manual.</p>
                </div>
              </div>

              <div className="auth-visual-feature-item">
                <span className="auth-visual-feature-icon">
                  <ShieldCheck size={16} />
                </span>
                <div className="auth-visual-feature-text">
                  <h4>Manajemen Multi-Outlet Terpusat</h4>
                  <p>Pantau stok barang, omzet penjualan, dan kinerja karyawan dari satu dashboard online.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Citation */}
          <div className="auth-visual-footer">
            <p className="auth-quote">
              "Semenjak pakai ORS, pencatatan keuangan dan stok hijab di butik kami jadi sangat rapi. QRIS-nya langsung terintegrasi instan!"
            </p>
            <p className="auth-quote-author">
              PT ORIGINAL INNOVATION DIGITAL — Merchant Solution Partner
            </p>
          </div>
        </div>
      </div>

      {/* Right Form Side - Clean, Light layout */}
      <div className="auth-form-side">
        <div className="auth-card">
          <div className="auth-card-header">
            <div className="auth-card-logo-wrapper">
              <Link to="/">
                <img 
                  src={orsLogo} 
                  alt="Orion Retail System" 
                  className="auth-card-logo" 
                />
              </Link>
            </div>
            <h3 className="auth-card-title">Selamat Datang Kembali</h3>
            <p className="auth-card-subtitle">
              Belum bergabung?{' '}
              <Link to="/register" style={{ color: 'var(--color-warm)', fontWeight: '600', textDecoration: 'underline' }}>
                Mulai Uji Coba Gratis
              </Link>
            </p>
          </div>

          {/* Validation Alert */}
          {error && (
            <div className="auth-alert" style={{ marginBottom: '1.25rem' }}>
              <AlertCircle size={18} className="auth-alert-icon" />
              <span>{error}</span>
            </div>
          )}

          {/* Interactive Form */}
          <form className="auth-form" onSubmit={handleSubmit}>
            {/* Email Input */}
            <div className="auth-input-group">
              <label className="auth-label">Alamat Email</label>
              <div className="auth-input-wrapper">
                <span className="auth-input-icon"><Mail size={16} /></span>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="merchant@orionretail.com" 
                  className="auth-input" 
                  required 
                  autoFocus
                />
              </div>
            </div>

            {/* Password Input + Visibility Toggle */}
            <div className="auth-input-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label className="auth-label">Password</label>
                <a href="#forgot" className="auth-forgot-link" onClick={(e) => {
                  e.preventDefault();
                  alert('Fitur reset password akan segera dikirimkan ke email Anda.');
                }}>
                  Lupa Password?
                </a>
              </div>
              <div className="auth-input-wrapper">
                <span className="auth-input-icon"><Lock size={16} /></span>
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="••••••••" 
                  className="auth-input" 
                  style={{ paddingRight: '2.8rem' }} // Add space for eye button
                  required 
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '0.9rem',
                    background: 'none',
                    border: 'none',
                    color: 'var(--color-text-muted)',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    padding: 0
                  }}
                  aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Remember Me Option */}
            <div className="auth-form-options">
              <label className="auth-checkbox-label">
                <input type="checkbox" style={{ accentColor: 'var(--color-warm)' }} />
                Ingat perangkat ini
              </label>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              className="btn-auth-primary"
              disabled={loading}
            >
              {loading ? (
                <span>Menyambungkan Kasir...</span>
              ) : (
                <>
                  Masuk Portal Kasir
                  <ArrowRight size={18} />
                </>
              )}
            </button>

            {/* Back to Home Link */}
            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
              <Link to="/" style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', textDecoration: 'none' }}>
                ← Kembali ke Beranda
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
