const WHATSAPP_URL =
  'https://wa.me/5511987889482?text=' +
  encodeURIComponent('Olá! Quero saber mais sobre a Lapid.');
const APP_URL = 'https://app.lapid.com.br';

const SANS = "Helvetica, Arial, sans-serif";

export function EmBreve() {
  return (
    <main
      style={{
        minHeight: '100svh',
        background: '#0A0A0A',
        color: '#F7F4EF',
        fontFamily: SANS,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '48px 24px 32px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Brilho dourado suave atrás da logo */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: '38%',
          left: '50%',
          width: 640,
          height: 640,
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(157,113,71,0.16) 0%, transparent 65%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', maxWidth: 520, width: '100%' }}>
        <h1 style={{ margin: 0 }}>
          <img
            src="/brand/02-logo-vertical-escuro.png"
            alt="Lapid"
            width={150}
            style={{ display: 'block', width: 'clamp(120px, 32vw, 150px)', height: 'auto' }}
          />
        </h1>

        <p
          style={{
            margin: '22px 0 0',
            color: '#BEA885',
            fontSize: 13,
            letterSpacing: '0.32em',
            textTransform: 'uppercase',
          }}
        >
          Gestão e IA para studios
        </p>

        <div style={{ width: 48, height: 1, background: '#9D7147', margin: '40px 0 32px' }} />

        <p style={{ margin: 0, fontSize: 'clamp(26px, 6vw, 32px)', fontWeight: 300, letterSpacing: '0.02em' }}>
          Em breve
        </p>
        <p style={{ margin: '12px 0 0', fontSize: 15, lineHeight: 1.6, color: 'rgba(247,244,239,0.62)' }}>
          Estamos preparando a nova Lapid. Fale com a gente pelo WhatsApp.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '100%', maxWidth: 300, marginTop: 36 }}>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              padding: '15px 24px',
              borderRadius: 999,
              background: '#9D7147',
              color: '#FFFFFF',
              fontSize: 15,
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43a9.37 9.37 0 0 1 6.67 2.77 9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.23 9.43-9.44 9.43m8.03-17.46A11.27 11.27 0 0 0 12.05.72C5.79.72.7 5.8.7 12.07c0 2 .52 3.95 1.52 5.67L.6 23.62l6.02-1.58a11.33 11.33 0 0 0 5.42 1.38h.01c6.26 0 11.35-5.09 11.35-11.35 0-3.03-1.18-5.88-3.32-8.03" />
            </svg>
            Falar no WhatsApp
          </a>
          <a
            href={APP_URL}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '14px 24px',
              borderRadius: 999,
              border: '1px solid rgba(190,168,133,0.45)',
              color: '#BEA885',
              fontSize: 15,
              fontWeight: 500,
              textDecoration: 'none',
            }}
          >
            Já sou cliente · Entrar
          </a>
        </div>
      </div>

      <footer style={{ position: 'relative', marginTop: 56, fontSize: 12, color: 'rgba(247,244,239,0.38)', display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
        <span>© {new Date().getFullYear()} Lapid</span>
        <a href="/termos" style={{ color: 'inherit' }}>Termos de uso</a>
        <a href="/privacidade" style={{ color: 'inherit' }}>Privacidade</a>
      </footer>
    </main>
  );
}
