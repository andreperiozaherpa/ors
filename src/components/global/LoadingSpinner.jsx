import React from 'react';

/**
 * Premium fullscreen Loading Spinner styled with the ORS Deep Navy and Gold design tokens.
 * Displayed during initial application mount or auth token validation.
 */
export default function LoadingSpinner() {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: '#172338', // Deep Midnight Navy base
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      fontFamily: 'var(--font-family-body)'
    }}>
      {/* Loading ring */}
      <div style={{
        width: '48px',
        height: '48px',
        border: '3px solid rgba(188, 162, 128, 0.15)', // Light Sand Gold trace
        borderTop: '3px solid #BCA280', // Active Solid Sand Gold
        borderRadius: '50%',
        animation: 'ors-spin 0.8s cubic-bezier(0.5, 0.1, 0.5, 0.9) infinite',
        marginBottom: '1.25rem'
      }}></div>
      
      {/* Label */}
      <p style={{ 
        color: 'rgba(255, 255, 255, 0.9)', 
        fontSize: '0.95rem', 
        fontWeight: '600', 
        letterSpacing: '0.05em' 
      }}>
        Menghubungkan ke Orion Retail System...
      </p>

      {/* Embedded dynamic keyframe for standalone loading experience */}
      <style>{`
        @keyframes ors-spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
