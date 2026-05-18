/* eslint-disable */
/* KAID Header — transparent over hero, solid void after scroll.
   Listens to window scroll and flips background + border. */

const HeaderBar = ({ logoStyle = 'typographic' }) => {
  const [hovered, setHovered] = React.useState(null);
  const [scrolled, setScrolled] = React.useState(false);
  const links = ['Collections', 'Runway', 'Lookbook', 'Atelier'];

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header data-screen-label="Landing — Header" style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      background: scrolled ? 'var(--kaid-void)' : 'transparent',
      borderBottom: scrolled
        ? '0.5px solid var(--kaid-graphite)'
        : '0.5px solid rgba(46,46,44,0.4)',
      transition: 'background 320ms cubic-bezier(0.2,0,0,1), border-color 320ms',
    }}>
      <div style={{
        height: 72, maxWidth: 1440, margin: '0 auto', padding: '0 56px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <a href="#top" aria-label="KAID — home" style={{
          textDecoration: 'none', display: 'flex', alignItems: 'center', height: 44,
        }}>
          {logoStyle === 'ornate' ? (
            <img src="assets/logo-ornate-knockout.png" alt="KAID" style={{
              height: 40, width: 'auto', display: 'block',
              filter: 'brightness(1.5) saturate(0.9)',
            }} />
          ) : (
            <span style={{
              fontFamily: 'var(--font-serif)', fontWeight: 300, fontSize: 28,
              letterSpacing: '0.35em', color: 'var(--kaid-ivory)',
              paddingLeft: '0.35em',
            }}>KAID</span>
          )}
        </a>

        {/* Nav */}
        <nav style={{ display: 'flex', gap: 40 }}>
          {links.map((label, i) => (
            <a key={label} href={`#${label.toLowerCase()}`}
              onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}
              style={{
                fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: 11,
                letterSpacing: '0.18em', textTransform: 'uppercase',
                color: hovered === i ? 'var(--kaid-ivory)' : 'var(--kaid-silver)',
                textDecoration: 'none',
                transition: 'color 180ms cubic-bezier(0.2,0,0,1)',
              }}>{label}</a>
          ))}
        </nav>

        {/* Header CTA */}
        <Button variant="outline" onClick={() => {
          const f = document.getElementById('atelier');
          if (f) window.scrollTo({ top: f.offsetTop - 72, behavior: 'smooth' });
        }}>Book a fitting</Button>
      </div>
    </header>
  );
};

window.HeaderBar = HeaderBar;
