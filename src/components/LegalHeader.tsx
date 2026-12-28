import { useState, useEffect } from 'react';

/**
 * Cabeçalho das páginas legais (/termos, /privacidade) enquanto o site está
 * em "em breve": logo clara sobre o topo escuro, escura quando a página rola,
 * e só o link "Entrar" (a página de vendas está fora do ar).
 */
export function LegalHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    handler();
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 100,
        background: scrolled ? 'rgba(250,250,248,0.9)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
        boxShadow: scrolled ? '0 1px 0 rgba(0,0,0,0.08)' : 'none',
        transition: 'background 0.3s ease, box-shadow 0.3s ease',
      }}
    >
      <div
        style={{
          maxWidth: '1200px', margin: '0 auto', padding: '0 24px',
          height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}
      >
        <a href="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
          <img
            src={scrolled ? '/lapid-logo-horizontal.svg' : '/lapid-logo-horizontal-escuro.svg'}
            alt="Lapid"
            style={{ height: '26px', display: 'block' }}
          />
        </a>
        <a
          href="https://app.lapid.com.br/auth"
          style={{
            padding: '9px 20px', fontSize: '14px', fontWeight: 500, borderRadius: '980px',
            textDecoration: 'none', fontFamily: 'Helvetica, Arial, sans-serif',
            color: scrolled ? '#9D7147' : '#BEA885',
            border: `1px solid ${scrolled ? 'rgba(157,113,71,0.45)' : 'rgba(190,168,133,0.45)'}`,
            transition: 'color 0.3s ease, border-color 0.3s ease',
          }}
        >
          Entrar
        </a>
      </div>
    </header>
  );
}
