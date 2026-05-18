/* eslint-disable */
/* KAID Hero — feathered split editorial.
   Image bleeds wide and its inner edge dissolves into the void via a horizontal
   mask. Type sits on a subtle, optional frosted plate so the columns merge
   without a hard boundary. Slow ken-burns drift, letterspacing-in headline. */

const HEADLINES = {
  royalty: { l1: 'Where royalty',  l2: 'meets the runway.', eyebrow: 'Collection No. 04 — Atelier' },
  dark:    { l1: 'Dress',          l2: 'the dark.',         eyebrow: 'Collection No. 04 — Atelier' },
  silence: { l1: 'The silhouette', l2: 'of silence.',       eyebrow: 'SS · MMXXVI — Couture' },
  room:    { l1: 'Wear',           l2: 'the room.',         eyebrow: 'Collection No. 04 — Atelier' },
};

const HERO_LOOKS = {
  'w2-twilight':  { src: 'assets/looks/w2-twilight.jpg',  label: 'Look 06 — Twilight Fold', pos: '50% 28%' },
  'm4-cathedral': { src: 'assets/looks/m4-cathedral.jpg', label: 'Look 04 — Cathedral',     pos: '50% 22%' },
  'w4-satin':     { src: 'assets/looks/w4-satin.jpg',     label: 'Look 08 — Slip of Sun',   pos: '50% 28%' },
  'm3-coat':      { src: 'assets/looks/m3-coat.jpg',      label: 'Look 03 — Black Coat',    pos: '50% 22%' },
};

const SplitHero = ({ look, imageSide, headline, showMeta }) => {
  const L = HERO_LOOKS[look] || HERO_LOOKS['w2-twilight'];
  const H = HEADLINES[headline] || HEADLINES['royalty'];
  const imgRight = imageSide !== 'left';
  const animKey = `${look}-${headline}-${imageSide}`;

  return (
    <section id="top" data-screen-label="Landing — Hero" style={{
      position: 'relative', minHeight: '100vh', paddingTop: 72,
      background: 'var(--kaid-void)', overflow: 'hidden',
    }}>
      {/* ───────── Image, full figure, anchored to the outer edge ───────── */}
      <div style={{
        position: 'absolute', top: 132, bottom: 0,
        [imgRight ? 'right' : 'left']: 0,
        width: '58%',
      }}>
        <img key={`img-${animKey}`} className="kaid-drift" src={L.src} alt={L.label} style={{
          position: 'absolute', inset: 0, width: '100%', height: '100%',
          objectFit: 'contain',
          objectPosition: imgRight ? '100% 100%' : '0% 100%',
          filter: 'saturate(0.95) contrast(1.06) brightness(1.02)',
          transformOrigin: imgRight ? 'right bottom' : 'left bottom',
        }} />
        {/* warm gold pull in highlights */}
        <div style={{
          position: 'absolute', inset: 0,
          background: imgRight
            ? 'radial-gradient(40% 40% at 75% 30%, rgba(201,168,76,0.22) 0%, transparent 65%)'
            : 'radial-gradient(40% 40% at 25% 30%, rgba(201,168,76,0.22) 0%, transparent 65%)',
          mixBlendMode: 'screen', pointerEvents: 'none',
        }} />
        {/* gentle inner-edge dissolve into the void — soft, not a hard wash */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: imgRight
            ? 'linear-gradient(90deg, rgba(8,8,8,0.95) 0%, rgba(8,8,8,0.45) 8%, transparent 22%)'
            : 'linear-gradient(270deg, rgba(8,8,8,0.95) 0%, rgba(8,8,8,0.45) 8%, transparent 22%)',
        }} />
        {/* subtle outer vignette so the figure isn't framed by a bright studio rectangle */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(120% 80% at 50% 45%, transparent 60%, rgba(8,8,8,0.55) 100%)',
        }} />
      </div>

      {/* ───────── Floating image meta (vertical label + index) ───────── */}
      {showMeta && (
        <>
          <div style={{
            position: 'absolute', top: 132 + 16, zIndex: 3,
            right: imgRight ? 40 : 'auto', left: imgRight ? 'auto' : 40,
            writingMode: 'vertical-rl', transform: 'rotate(180deg)',
            fontFamily: 'var(--font-sans)', fontSize: 10, fontWeight: 500,
            letterSpacing: '0.32em', textTransform: 'uppercase',
            color: 'var(--kaid-silver-bright)',
          }}>{L.label}</div>
          <div style={{
            position: 'absolute', bottom: 40, zIndex: 3,
            right: imgRight ? 40 : 'auto', left: imgRight ? 'auto' : 40,
            fontFamily: 'var(--font-serif)', fontWeight: 300,
            fontSize: 14, letterSpacing: '0.2em',
            display: 'flex', alignItems: 'baseline', gap: 10,
          }}>
            <span style={{ color: 'var(--kaid-gold)' }}>01</span>
            <span style={{ color: 'var(--kaid-graphite)' }}>/</span>
            <span style={{ color: 'var(--kaid-silver)', fontSize: 11 }}>04</span>
          </div>
        </>
      )}

      {/* ───────── Content grid (single canvas, columns share the void) ───────── */}
      <div style={{
        position: 'relative', zIndex: 2, maxWidth: 1440, margin: '0 auto',
        padding: '0 56px', minHeight: 'calc(100vh - 72px)',
        display: 'flex', alignItems: 'center',
        flexDirection: imgRight ? 'row' : 'row-reverse',
      }}>
        {/* Type column — sits directly on the void; image feathers in beside it */}
        <div style={{
          flex: '0 1 560px', maxWidth: 560, position: 'relative',
        }}>
          <div key={`eb-${animKey}`} className="kaid-fade" style={{
            display: 'flex', alignItems: 'center', gap: 14, marginBottom: 32,
          }}>
            <div style={{ width: 36, height: 0.5, background: 'var(--kaid-gold)' }} />
            <Eyebrow>{H.eyebrow}</Eyebrow>
          </div>

          <h1 key={`h1-${animKey}`} className="kaid-track-in" style={{
            fontFamily: 'var(--font-serif)', fontWeight: 300,
            fontSize: 'clamp(56px, 6.6vw, 100px)', letterSpacing: '0.04em',
            lineHeight: 0.98, color: 'var(--kaid-ivory)',
            margin: 0, marginBottom: 36, textWrap: 'balance',
          }}>
            {H.l1}<br/>{H.l2}
          </h1>

          <p key={`sub-${animKey}`} className="kaid-fade" style={{
            fontFamily: 'var(--font-sans)', fontWeight: 300, fontSize: 15,
            lineHeight: 1.8, color: 'var(--kaid-silver-bright)',
            margin: 0, marginBottom: 48, maxWidth: 440,
            animationDelay: '120ms',
          }}>
            Editorial dresses, hand-finished in the atelier. Released in silence —
            for those who command a room.
          </p>

          <div className="kaid-fade" style={{
            display: 'flex', gap: 16, animationDelay: '240ms', flexWrap: 'wrap',
          }}>
            <Button variant="primary" onClick={() => {
              const c = document.getElementById('collections');
              if (c) window.scrollTo({ top: c.offsetTop - 72, behavior: 'smooth' });
            }}>Explore the collection</Button>
            <Button variant="ghost" onClick={() => {
              const r = document.getElementById('runway');
              if (r) window.scrollTo({ top: r.offsetTop - 72, behavior: 'smooth' });
            }}>Reserve a seat</Button>
          </div>
        </div>

        {/* spacer so the type column doesn't drift over the image */}
        <div style={{ flex: 1, minWidth: 0 }} />
      </div>

      {/* ───────── Footer meta (scroll + season) ───────── */}
      {showMeta && (
        <div style={{
          position: 'absolute', left: 56, bottom: 40, zIndex: 3,
          display: 'flex', alignItems: 'center', gap: 12,
          fontFamily: 'var(--font-sans)', fontSize: 10, fontWeight: 500,
          letterSpacing: '0.22em', textTransform: 'uppercase',
          color: 'var(--kaid-silver)',
        }}>
          <span>Scroll</span>
          <span style={{ display: 'inline-block', width: 28, height: 0.5, background: 'var(--kaid-silver)' }}></span>
          <span>SS · MMXXVI</span>
        </div>
      )}
    </section>
  );
};

window.SplitHero = SplitHero;
