import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Mail, 
  Lock, 
  User, 
  Store, 
  Phone, 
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
 * Premium Merchant Registration Page.
 * Styled using custom ORS design tokens for elite visual branding.
 */
export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    whatsApp: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validations
    if (!formData.name) {
      setError('Nama lengkap wajib diisi.');
      return;
    }
    if (!formData.businessName) {
      setError('Nama bisnis/toko wajib diisi.');
      return;
    }
    if (!formData.whatsApp) {
      setError('Nomor WhatsApp aktif wajib diisi.');
      return;
    }
    if (!formData.email) {
      setError('Alamat email wajib diisi.');
      return;
    }
    if (!formData.password) {
      setError('Password wajib diisi.');
      return;
    }
    if (formData.password.length < 8) {
      setError('Keamanan Password lemah. Gunakan minimal 8 karakter.');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Konfirmasi password tidak sesuai. Silakan periksa kembali.');
      return;
    }

    setLoading(true);
    try {
      await register(formData);
      alert('Pendaftaran Berhasil! Sesi pendaftaran disetujui. Silakan cek WhatsApp Anda untuk verifikasi atau langsung login.');
      navigate('/login', { replace: true });
    } catch (err) {
      setError(err.message || 'Pendaftaran gagal. Silakan coba kembali beberapa saat lagi.');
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
            <h3 className="auth-card-title">Daftar Mitra Merchant</h3>
            <p className="auth-card-subtitle">
              Sudah memiliki akun?{' '}
              <Link to="/login" style={{ color: 'var(--color-warm)', fontWeight: '600', textDecoration: 'underline' }}>
                Masuk ke Portal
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
            {/* Full Name & Business Name Input Grid */}
            <div className="auth-input-grid">
              <div className="auth-input-group">
                <label className="auth-label">Nama Lengkap</label>
                <div className="auth-input-wrapper">
                  <span className="auth-input-icon"><User size={16} /></span>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Budi Santoso" 
                    className="auth-input" 
                    required 
                  />
                </div>
              </div>

              <div className="auth-input-group">
                <label className="auth-label">Nama Bisnis/Toko</label>
                <div className="auth-input-wrapper">
                  <span className="auth-input-icon"><Store size={16} /></span>
                  <input 
                    type="text" 
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleInputChange}
                    placeholder="Butik Hijabku" 
                    className="auth-input" 
                    required 
                  />
                </div>
              </div>
            </div>

            {/* WhatsApp Input */}
            <div className="auth-input-group">
              <label className="auth-label">Nomor WhatsApp Aktif</label>
              <div className="auth-input-wrapper">
                <span className="auth-input-icon"><Phone size={16} /></span>
                <input 
                  type="tel" 
                  name="whatsApp"
                  value={formData.whatsApp}
                  onChange={handleInputChange}
                  placeholder="081234567890" 
                  className="auth-input" 
                  required 
                />
              </div>
            </div>

            {/* Email Input */}
            <div className="auth-input-group">
              <label className="auth-label">Alamat Email</label>
              <div className="auth-input-wrapper">
                <span className="auth-input-icon"><Mail size={16} /></span>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="merchant@orionretail.com" 
                  className="auth-input" 
                  required 
                />
              </div>
            </div>

            {/* Passwords Grid + Visibility Toggles */}
            <div className="auth-input-grid">
              {/* Password */}
              <div className="auth-input-group">
                <label className="auth-label">Password</label>
                <div className="auth-input-wrapper">
                  <span className="auth-input-icon"><Lock size={16} /></span>
                  <input 
                    type={showPassword ? 'text' : 'password'} 
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="••••••••" 
                    className="auth-input" 
                    style={{ paddingRight: '2.8rem' }}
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

              {/* Confirm Password */}
              <div className="auth-input-group">
                <label className="auth-label">Konfirmasi Password</label>
                <div className="auth-input-wrapper">
                  <span className="auth-input-icon"><Lock size={16} /></span>
                  <input 
                    type={showConfirmPassword ? 'text' : 'password'} 
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    placeholder="••••••••" 
                    className="auth-input" 
                    style={{ paddingRight: '2.8rem' }}
                    required 
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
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
                    aria-label={showConfirmPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                  >
                    {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
            </div>

            {/* Terms check */}
            <div className="auth-form-options">
              <label className="auth-checkbox-label">
                <input type="checkbox" required style={{ accentColor: 'var(--color-warm)' }} />
                <span>Saya menyetujui <a href="#syarat" style={{ color: '#172338', fontWeight: '600' }}>Syarat & Ketentuan</a> ORS</span>
              </label>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              className="btn-auth-primary"
              disabled={loading}
            >
              {loading ? (
                <span>Membuat Akun...</span>
              ) : (
                <>
                  Buat Akun Merchant
                  <ArrowRight size={18} />
                </>
              )}
            </button>

            {/* Back to Home */}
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
