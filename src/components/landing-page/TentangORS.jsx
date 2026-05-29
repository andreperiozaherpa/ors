import React from 'react';

export default function TentangORS() {
  return (
    <section id="tentang" className="section-bg-subtle">
      <div className="container">
        <div className="about-grid reveal">
          {/* Left Column: Context7 PT ORIGINAL INNOVATION DIGITAL positioning */}
          <div className="about-content-left">
            <div className="section-header" style={{ textAlign: 'left', margin: '0 0 2rem 0', maxWidth: '100%' }}>
              <span className="section-tag" style={{ color: 'var(--color-warm)', backgroundColor: 'var(--color-warm-light)' }}>
                Mengenal ORS
              </span>
              <h2>Sahabat Terbaik Tumbuh Kembang Usaha Anda</h2>
            </div>
            
            <p>
              Orion Retail System (ORS) adalah platform teknologi ritel dan merchant management yang dikembangkan dengan penuh kepedulian oleh <strong>PT ORIGINAL INNOVATION DIGITAL</strong>. 
            </p>
            <p>
              Visi kami sederhana: menghadirkan teknologi kasir dan pembayaran digital kelas dunia yang mudah dipahami, bersahabat, dan terjangkau bagi para pelaku usaha UMKM maupun bisnis multi-cabang di Indonesia.
            </p>

            <div className="about-highlights">
              <div className="about-highlight-item" style={{ borderColor: 'var(--color-warm)' }}>
                <h4>Teknologi Lokal 🇮🇩</h4>
                <p>Dikembangkan 100% oleh talenta terbaik Indonesia untuk menjawab kebutuhan unik pasar dalam negeri.</p>
              </div>
              <div className="about-highlight-item" style={{ borderColor: 'var(--color-accent)' }}>
                <h4>Peduli UMKM</h4>
                <p>Biaya langganan transparan, mudah dioperasikan, dan selalu siap mendampingi perjalanan sukses Anda.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Statement Card */}
          <div className="about-visual-right" style={{ border: '3px solid var(--color-warm-light)' }}>
            <span className="about-notice-badge" style={{ color: 'var(--color-accent)', backgroundColor: 'var(--color-accent-light)' }}>
              Komitmen Kami
            </span>
            <blockquote className="about-notice-quote">
              "Kami percaya teknologi tercanggih sekalipun tidak akan berarti tanpa adanya sentuhan kemudahan kemanusiaan bagi para penggunanya."
            </blockquote>
            <p className="about-notice-desc">
              <strong>Pemberitahuan Resmi:</strong> ORS secara eksklusif adalah penyedia <em>software kasir online (Point of Sale)</em>, dashboard manajemen merchant, serta integrasi mesin pembayaran digital untuk toko ritel Anda. Kami bukanlah toko busana/pakaian fisik maupun penjual pakaian retail.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
