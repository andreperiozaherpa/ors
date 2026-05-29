import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft,
  ShoppingCart,
  QrCode,
  Banknote,
  Search,
  Plus,
  Minus,
  Trash2,
  Receipt
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import orsLogo from '../../assets/ors-logo.png';

/**
 * Premium Point of Sale (POS) Cashier Interface Placeholder.
 * Employs CSS custom variables and integrates context actions.
 */
export default function KasirPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  // Mock product catalog for interactive demonstration
  const catalog = [
    { id: 1, name: 'Hijab Pashmina Silk Premium', price: 85000, category: 'Fashion', stock: 12 },
    { id: 2, name: 'Hijab Voal Scarf Laser-Cut', price: 65000, category: 'Fashion', stock: 24 },
    { id: 3, name: 'Gamis Satin Velvet Chantilly', price: 245000, category: 'Fashion', stock: 8 },
    { id: 4, name: 'Espresso Blend Coffee Bean (250g)', price: 95000, category: 'F&B', stock: 15 },
    { id: 5, name: 'Aren Latte Ice (Signature)', price: 28000, category: 'F&B', stock: 50 },
    { id: 6, name: 'Croissant Butter Flaky', price: 22000, category: 'F&B', stock: 30 }
  ];

  // Cart operations state
  const [cart, setCart] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState('QRIS');
  const [searchQuery, setSearchQuery] = useState('');

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => 
        item.id === product.id ? { ...item, qty: item.qty + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const updateQty = (id, change) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQty = item.qty + change;
        return newQty > 0 ? { ...item, qty: newQty } : null;
      }
      return item;
    }).filter(Boolean));
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const getSubtotal = () => cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const getTax = () => Math.round(getSubtotal() * 0.11); // 11% PPN
  const getTotal = () => getSubtotal() + getTax();

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('Keranjang belanja kosong! Silakan pilih produk terlebih dahulu.');
      return;
    }
    
    alert(`Transaksi Berhasil! \n\nMetode Pembayaran: ${paymentMethod}\nTotal Bayar: Rp ${getTotal().toLocaleString('id-ID')}\n\nStruk akan dicetak otomatis.`);
    setCart([]);
  };

  const filteredCatalog = catalog.filter(product => 
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--color-bg-subtle)', fontFamily: 'var(--font-family-body)' }}>
      
      {/* 1. Header Bar */}
      <header style={{
        backgroundColor: '#172338',
        color: '#FFFFFF',
        padding: '0.75rem 2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: 'var(--shadow-sm)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <Link to="/service/dashboard" style={{
            color: '#FFFFFF',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            fontSize: '0.85rem',
            fontWeight: '600',
            textDecoration: 'none',
            background: 'rgba(255,255,255,0.08)',
            padding: '0.4rem 0.8rem',
            borderRadius: '8px'
          }}>
            <ArrowLeft size={14} />
            Kembali ke Dashboard
          </Link>
          <img src={orsLogo} alt="ORS Logo" style={{ height: '30px', filter: 'brightness(0) invert(1)' }} />
          <span style={{ fontSize: '1.1rem', fontWeight: '800', letterSpacing: '-0.02em', color: 'var(--color-warm)' }}>
            PORTAL KASIR (POS)
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.85rem' }}>
          <span style={{ fontWeight: '600' }}>{user?.businessName || 'Merchant Store'}</span>
          <span style={{ color: 'rgba(255,255,255,0.5)' }}>|</span>
          <span style={{ color: 'var(--color-warm)', fontWeight: '600' }}>Aktif</span>
        </div>
      </header>

      {/* 2. Main POS Grid Layout */}
      <div style={{ display: 'flex', flex: 1, flexWrap: 'wrap' }}>
        
        {/* Left Column: Product Selection Catalog */}
        <div style={{ flex: 1.4, padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem', minWidth: '350px' }}>
          {/* Search bar */}
          <div style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            backgroundColor: '#FFFFFF',
            borderRadius: '12px',
            border: '1px solid var(--color-border)',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <span style={{ position: 'absolute', left: '1rem', color: 'var(--color-text-muted)', display: 'inline-flex' }}>
              <Search size={16} />
            </span>
            <input 
              type="text" 
              placeholder="Cari nama produk di katalog kasir..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.8rem 1rem 0.8rem 2.8rem',
                border: 'none',
                borderRadius: '12px',
                outline: 'none',
                fontSize: '0.95rem'
              }}
            />
          </div>

          {/* Product Catalog Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: '1rem'
          }}>
            {filteredCatalog.map(product => (
              <div 
                key={product.id}
                onClick={() => addToCart(product)}
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '12px',
                  padding: '1.25rem',
                  border: '1px solid var(--color-border)',
                  boxShadow: 'var(--shadow-sm)',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'var(--transition-smooth)',
                  minHeight: '140px'
                }}
                onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--color-warm)'}
                onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--color-border)'}
              >
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--color-warm)', backgroundColor: 'var(--color-warm-light)', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
                    {product.category}
                  </span>
                  <h4 style={{ color: '#172338', fontWeight: '700', fontSize: '0.95rem', marginTop: '0.6rem', marginBottom: '0.25rem', lineHeight: '1.4' }}>
                    {product.name}
                  </h4>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                  <span style={{ fontWeight: '800', color: '#172338', fontSize: '0.95rem' }}>
                    Rp {product.price.toLocaleString('id-ID')}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                    Stok: {product.stock}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Checkout Cart Summary Panel */}
        <div style={{
          flex: 0.8,
          backgroundColor: '#FFFFFF',
          borderLeft: '1px solid var(--color-border)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          minWidth: '320px',
          boxShadow: '-2px 0 10px rgba(0,0,0,0.02)'
        }}>
          {/* Cart Header */}
          <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '700', color: '#172338' }}>
              <ShoppingCart size={18} />
              Keranjang Belanja
            </span>
            <span style={{ backgroundColor: 'var(--color-accent-light)', color: '#172338', fontSize: '0.8rem', fontWeight: '700', padding: '0.2rem 0.6rem', borderRadius: '20px' }}>
              {cart.reduce((sum, item) => sum + item.qty, 0)} Item
            </span>
          </div>

          {/* Cart Items List */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 1.5rem' }}>
            {cart.length === 0 ? (
              <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-muted)', textAlign: 'center', gap: '0.75rem' }}>
                <ShoppingCart size={36} style={{ color: 'var(--color-border)', strokeWidth: 1.5 }} />
                <p style={{ fontSize: '0.85rem' }}>Keranjang masih kosong.<br />Klik item produk di katalog sebelah kiri.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {cart.map(item => (
                  <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px dashed var(--color-border)', paddingBottom: '0.75rem' }}>
                    <div style={{ flex: 1, paddingRight: '0.5rem' }}>
                      <h5 style={{ color: '#172338', fontWeight: '600', fontSize: '0.88rem', margin: 0 }}>{item.name}</h5>
                      <span style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                        Rp {item.price.toLocaleString('id-ID')} x {item.qty}
                      </span>
                    </div>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      {/* Quantity Controls */}
                      <button onClick={() => updateQty(item.id, -1)} style={{ border: '1px solid var(--color-border)', backgroundColor: '#F8FAFC', borderRadius: '4px', cursor: 'pointer', display: 'flex', padding: '0.2rem' }}>
                        <Minus size={12} />
                      </button>
                      <span style={{ fontSize: '0.88rem', fontWeight: '700', minWidth: '15px', textAlign: 'center' }}>{item.qty}</span>
                      <button onClick={() => addToCart(item)} style={{ border: '1px solid var(--color-border)', backgroundColor: '#F8FAFC', borderRadius: '4px', cursor: 'pointer', display: 'flex', padding: '0.2rem' }}>
                        <Plus size={12} />
                      </button>
                      
                      {/* Delete */}
                      <button onClick={() => removeFromCart(item.id)} style={{ border: 'none', background: 'none', color: '#EF4444', cursor: 'pointer', display: 'flex', marginLeft: '0.3rem' }}>
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Payment Details Form */}
          <div style={{ borderTop: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg-subtle)', padding: '1.25rem 1.5rem' }}>
            {/* Calculation */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Subtotal</span>
                <span style={{ fontWeight: '600' }}>Rp {getSubtotal().toLocaleString('id-ID')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>PPN (11%)</span>
                <span>Rp {getTax().toLocaleString('id-ID')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', fontWeight: '800', color: '#172338', borderTop: '1px solid var(--color-border)', paddingTop: '0.5rem', marginTop: '0.25rem' }}>
                <span>Total Bayar</span>
                <span>Rp {getTotal().toLocaleString('id-ID')}</span>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div style={{ marginBottom: '1.25rem' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.5rem' }}>METODE PEMBAYARAN</span>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                {/* QRIS */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('QRIS')}
                  style={{
                    backgroundColor: paymentMethod === 'QRIS' ? '#172338' : '#FFFFFF',
                    color: paymentMethod === 'QRIS' ? '#FFFFFF' : '#172338',
                    border: '1px solid #172338',
                    borderRadius: '8px',
                    padding: '0.6rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.4rem',
                    fontWeight: '600',
                    fontSize: '0.85rem',
                    transition: 'var(--transition-smooth)'
                  }}
                >
                  <QrCode size={14} />
                  QRIS Instan
                </button>
                {/* Cash */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('Tunai')}
                  style={{
                    backgroundColor: paymentMethod === 'Tunai' ? '#172338' : '#FFFFFF',
                    color: paymentMethod === 'Tunai' ? '#FFFFFF' : '#172338',
                    border: '1px solid #172338',
                    borderRadius: '8px',
                    padding: '0.6rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.4rem',
                    fontWeight: '600',
                    fontSize: '0.85rem',
                    transition: 'var(--transition-smooth)'
                  }}
                >
                  <Banknote size={14} />
                  Tunai (Cash)
                </button>
              </div>
            </div>

            {/* Checkout CTA */}
            <button
              onClick={handleCheckout}
              style={{
                width: '100%',
                backgroundColor: 'var(--color-warm)',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '10px',
                padding: '0.8rem',
                fontSize: '0.95rem',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                boxShadow: '0 4px 12px rgba(188,162,128,0.2)'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#A38C69'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--color-warm)'}
            >
              <Receipt size={16} />
              Proses Pembayaran & Cetak
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
