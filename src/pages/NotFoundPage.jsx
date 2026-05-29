import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';

/**
 * Premium 404 NotFound page.
 * Styled in Midnight Navy and Sand Gold, giving guest users a high-trust redirect link.
 */
export default function NotFoundPage() {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#172338', // Deep space corporate navy
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#FFFFFF',
      fontFamily: 'var(--font-family-body)',
      padding: '2rem',
      textAlign: 'center'
    }}>
      <ShieldAlert size={64} style={{ color: 'var(--color-warm)', marginBottom: '1.5rem' }} />
      
      <h1 style={{ 
        fontSize: '4.5rem', 
        fontWeight: '900', 
        marginBottom: '0.5rem', 
        fontFamily: 'var(--font-family-display)',
        letterSpacing: '-0.03em',
        lineHeight: 1
      }}>
        404
      </h1>
      
      <h2 style={{ 
        fontSize: '1.5rem', 
        fontWeight: '700', 
        color: 'rgba(255, 255, 255, 0.95)', 
        marginBottom: '1rem',
        letterSpacing: '-0.01em'
      }}>
        Halaman Tidak Ditemukan
      </h2>
      
      <p style={{ 
        color: 'rgba(255, 255, 255, 0.7)', 
        fontSize: '0.95rem', 
        maxWidth: '420px', 
        lineHeight: '1.6', 
        marginBottom: '2rem' 
      }}>
        Mohon maaf, halaman portal kasir atau administrasi yang Kakak cari tidak tersedia atau sedang dipindahkan.
      </p>
      
      <Link to="/" style={{
        backgroundColor: 'var(--color-warm)', // Sand Gold button
        color: '#FFFFFF',
        textDecoration: 'none',
        padding: '0.8rem 1.75rem',
        borderRadius: '10px',
        fontWeight: '700',
        fontSize: '0.95rem',
        boxShadow: '0 4px 14px rgba(188, 162, 128, 0.25)',
        transition: 'var(--transition-smooth)'
      }}
      onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#A38C69'}
      onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--color-warm)'}
      >
        Kembali ke Beranda Ritel
      </Link>
    </div>
  );
}
