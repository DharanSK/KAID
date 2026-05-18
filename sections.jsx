/* eslint-disable */
/* KAID landing sections — Manifesto, Collection teaser, Runway, Atelier strip, Footer.
   Editorial rhythm: 128px section padding, hairline rules, single gold accent per surface. */

const { useState: useS } = React;

/* ─── Manifesto — centered italic gold pull-quote ─────────────────────────── */
const Manifesto = () => (
  <section id="atelier-quote" data-screen-label="Landing — Manifesto" style={{
    padding: '160px 56px',
    borderTop: '0.5px solid var(--kaid-graphite)',
    borderBottom: '0.5px solid var(--kaid-graphite)',
    background: 'var(--kaid-void)',
  }}>
    <div style={{ maxWidth: 960, margin: '0 auto', textAlign: 'center' }}>
      <Eyebrow>The Maison</Eyebrow>
      <div style={{
        fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 300,
        fontSize: 'clamp(32px, 4vw, 56px)', letterSpacing: '0.02em', lineHeight: 1.3,
        color: 'var(--kaid-gold)', margin: '40px auto 56px', maxWidth: 920,
      }}>
        "The quietest presence.<br/>The loudest memory."
      </div>
      <p style={{
        fontFamily: 'var(--font-sans)', fontSize: 15, lineHeight: 1.9, fontWeight: 300,
        color: 'var(--kaid-silver)', maxWidth: 620, margin: '0 auto',
      }}>
        KAID is an atelier of editorial dresses, cut for the runway and finished by hand.
        Each look is a single edition. Each thread is chosen. There is no second season of any garment.
      </p>
    </div>
  </section>
);

/* ─── Collection teaser — 6 looks in 3 cols ───────────────────────────────── */
const CollectionTeaser = () => {
  const [hover, setHover] = useS(null);
  const items = LOOKS.slice(0, 6);

  return (
    <section id="collections" data-screen-label="Landing — Collection" style={{
      padding: '128px 56px', maxWidth: 1440, margin: '0 auto',
    }}>
      <div style={{
        display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
        marginBottom: 64, gap: 32, flexWrap: 'wrap',
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <Eyebrow>The Collection · No. 04</Eyebrow>
          <h2 style={{
            fontFamily: 'var(--font-serif)', fontWeight: 300,
            fontSize: 'clamp(40px, 5vw, 72px)',
            letterSpacing: '0.04em', lineHeight: 1.0, color: 'var(--kaid-ivory)',
            margin: 0, maxWidth: 760,
          }}>Twelve looks.<br/>One commandment.</h2>
        </div>
        <Button variant="ghost">View all twelve</Button>
      </div>

      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 8, rowGap: 80,
      }}>
        {items.map(look => (
          <div key={look.id}
            onMouseEnter={() => setHover(look.id)} onMouseLeave={() => setHover(null)}
            style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{
              position: 'relative', overflow: 'hidden', aspectRatio: '3/4',
              background: 'var(--kaid-charcoal)',
            }}>
              <img src={look.img} alt={look.name} style={{
                position: 'absolute', inset: 0, width: '100%', height: '100%',
                objectFit: 'cover', objectPosition: look.pos,
                filter: 'saturate(0.85) contrast(1.05)',
                transform: hover === look.id ? 'scale(1.035)' : 'scale(1)',
                transition: 'transform 600ms cubic-bezier(0.2,0,0,1)',
              }} />
              {/* warm gold pull */}
              <div style={{
                position: 'absolute', inset: 0,
                background: 'radial-gradient(70% 50% at 70% 20%, rgba(201,168,76,0.12) 0%, transparent 60%)',
                mixBlendMode: 'screen', pointerEvents: 'none',
              }} />
              {/* dark vignette */}
              <div style={{
                position: 'absolute', inset: 0,
                background: 'radial-gradient(120% 90% at 50% 40%, transparent 55%, rgba(8,8,8,0.55) 100%)',
                pointerEvents: 'none',
              }} />
              {/* bottom protection */}
              <div style={{
                position: 'absolute', inset: 'auto 0 0 0', height: '40%',
                background: 'linear-gradient(to top, rgba(8,8,8,0.85), transparent)',
                pointerEvents: 'none',
              }} />
              {/* look number tag */}
              <div style={{
                position: 'absolute', top: 18, left: 18,
                fontFamily: 'var(--font-sans)', fontSize: 10, letterSpacing: '0.22em',
                textTransform: 'uppercase', color: 'var(--kaid-silver-bright)',
              }}>Look {look.no}</div>
              {/* gender tick — top right */}
              <div style={{
                position: 'absolute', top: 18, right: 18,
                fontFamily: 'var(--font-serif)', fontSize: 14, fontWeight: 300,
                letterSpacing: '0.18em', color: 'var(--kaid-gold)',
              }}>{look.gender}</div>
              {/* hover open-look button */}
              <div style={{
                position: 'absolute', inset: 'auto 0 0 0', padding: '20px',
                opacity: hover === look.id ? 1 : 0,
                transform: hover === look.id ? 'translateY(0)' : 'translateY(8px)',
                transition: 'all 320ms cubic-bezier(0.2,0,0,1)',
                display: 'flex', justifyContent: 'center',
              }}>
                <Button variant="outline" style={{ padding: '10px 22px' }}>Open look</Button>
              </div>
            </div>
            <div style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16,
            }}>
              <div style={{
                fontFamily: 'var(--font-serif)', fontWeight: 300, fontSize: 22,
                letterSpacing: '0.03em', color: 'var(--kaid-ivory)',
              }}>{look.name}</div>
              <div style={{
                fontFamily: 'var(--font-sans)', fontSize: 10, letterSpacing: '0.2em',
                textTransform: 'uppercase', color: 'var(--kaid-silver)',
                textAlign: 'right',
              }}>{look.fabric}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

/* ─── Runway schedule — four shows ────────────────────────────────────────── */
const SHOWS = [
  { date: '04 · III · MMXXVI', day: 'Wednesday', time: '21:00 CET', city: 'Paris',    venue: 'Palais Galliera',          seats: 'Last seats' },
  { date: '21 · III · MMXXVI', day: 'Saturday',  time: '20:30 CET', city: 'Milano',   venue: 'Pinacoteca di Brera',      seats: 'Available' },
  { date: '09 · IV · MMXXVI',  day: 'Thursday',  time: '19:00 EDT', city: 'New York', venue: 'Park Avenue Armory',       seats: 'By invitation' },
  { date: '02 · V · MMXXVI',   day: 'Saturday',  time: '20:00 BST', city: 'London',   venue: 'Tate Britain · Duveen',    seats: 'Waitlist' },
];

const ShowRow = ({ show }) => {
  const [hover, setHover] = useS(false);
  const seatColor = show.seats === 'Last seats' ? 'var(--kaid-gold)' : 'var(--kaid-silver)';
  return (
    <div
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: 'grid',
        gridTemplateColumns: '1.3fr 1fr 1.6fr 1fr auto',
        alignItems: 'center', gap: 32, padding: '40px 0',
        borderTop: '0.5px solid var(--kaid-graphite)',
        transition: 'background 180ms',
      }}>
      <div>
        <div style={{
          fontFamily: 'var(--font-serif)', fontWeight: 300, fontSize: 28,
          color: hover ? 'var(--kaid-ivory)' : 'var(--kaid-silver-bright)',
          letterSpacing: '0.05em', lineHeight: 1, transition: 'color 180ms',
        }}>{show.date}</div>
        <div style={{
          fontFamily: 'var(--font-sans)', fontSize: 10, letterSpacing: '0.2em',
          textTransform: 'uppercase', color: 'var(--kaid-silver)', marginTop: 10,
        }}>{show.day} · {show.time}</div>
      </div>
      <div style={{
        fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 500,
        letterSpacing: '0.22em', textTransform: 'uppercase',
        color: 'var(--kaid-ivory)',
      }}>{show.city}</div>
      <div style={{
        fontFamily: 'var(--font-serif)', fontWeight: 300, fontSize: 22,
        color: hover ? 'var(--kaid-ivory)' : 'var(--kaid-silver-bright)',
        letterSpacing: '0.02em', transition: 'color 180ms',
      }}>{show.venue}</div>
      <div style={{
        fontFamily: 'var(--font-sans)', fontSize: 10, letterSpacing: '0.2em',
        textTransform: 'uppercase', color: seatColor,
        display: 'flex', alignItems: 'center', gap: 8,
      }}>
        <span style={{
          display: 'inline-block', width: 6, height: 6, borderRadius: '50%',
          background: seatColor,
        }}></span>
        {show.seats}
      </div>
      <Button variant="outline" style={{ padding: '12px 22px' }}>Reserve</Button>
    </div>
  );
};

const RunwayBlock = () => (
  <section id="runway" data-screen-label="Landing — Runway" style={{
    padding: '128px 56px', maxWidth: 1440, margin: '0 auto',
    borderTop: '0.5px solid var(--kaid-graphite)',
  }}>
    <div style={{
      display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64,
      alignItems: 'flex-end', marginBottom: 64,
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <Eyebrow>The Runway · MMXXVI</Eyebrow>
        <h2 style={{
          fontFamily: 'var(--font-serif)', fontWeight: 300,
          fontSize: 'clamp(40px, 5vw, 72px)',
          letterSpacing: '0.04em', lineHeight: 1.0, color: 'var(--kaid-ivory)', margin: 0,
        }}>Four nights.<br/>Four cities.</h2>
      </div>
      <p style={{
        fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: 1.9, fontWeight: 300,
        color: 'var(--kaid-silver)', maxWidth: 460, margin: 0, justifySelf: 'end',
      }}>
        Collection No. 04 walks four houses across two months. Seats are released by
        invitation. Reservations open one cycle before each show.
      </p>
    </div>

    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {SHOWS.map((s, i) => <ShowRow key={i} show={s} />)}
      <div style={{ borderTop: '0.5px solid var(--kaid-graphite)' }} />
    </div>
  </section>
);

/* ─── Lookbook teaser — wide editorial image with overlaid quote ──────────── */
const LookbookTeaser = () => (
  <section id="lookbook" data-screen-label="Landing — Lookbook" style={{
    position: 'relative', height: 'min(720px, 90vh)', overflow: 'hidden',
    background: 'var(--kaid-charcoal)',
    borderTop: '0.5px solid var(--kaid-graphite)',
  }}>
    <img src="assets/looks/m4-cathedral.jpg" alt="" style={{
      position: 'absolute', inset: 0, width: '100%', height: '100%',
      objectFit: 'cover', objectPosition: '50% 28%',
      filter: 'saturate(0.78) contrast(1.06) brightness(0.85)',
    }} />
    <div style={{
      position: 'absolute', inset: 0,
      background: 'linear-gradient(180deg, rgba(8,8,8,0.55) 0%, rgba(8,8,8,0.35) 40%, rgba(8,8,8,0.85) 100%)',
    }} />
    <div style={{
      position: 'absolute', inset: 0,
      background: 'radial-gradient(60% 50% at 75% 25%, rgba(201,168,76,0.12) 0%, transparent 60%)',
      mixBlendMode: 'screen',
    }} />

    <div style={{
      position: 'relative', height: '100%', maxWidth: 1440, margin: '0 auto',
      padding: '0 56px', display: 'flex', flexDirection: 'column',
      justifyContent: 'center',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 28 }}>
        <div style={{ width: 36, height: 0.5, background: 'var(--kaid-gold)' }} />
        <Eyebrow>The Lookbook · SS · MMXXVI</Eyebrow>
      </div>
      <h2 style={{
        fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 300,
        fontSize: 'clamp(36px, 4.5vw, 64px)', letterSpacing: '0.02em',
        lineHeight: 1.25, color: 'var(--kaid-ivory)',
        margin: 0, maxWidth: 720, textWrap: 'balance',
      }}>
        "Cut against the dark. Lit by a single window.<br/>
        Photographed in silence."
      </h2>
      <div style={{ marginTop: 48, display: 'flex', gap: 16 }}>
        <Button variant="outline">Open the lookbook</Button>
      </div>
    </div>

    {/* corner meta */}
    <div style={{
      position: 'absolute', bottom: 32, right: 56,
      fontFamily: 'var(--font-sans)', fontSize: 10, fontWeight: 500,
      letterSpacing: '0.22em', textTransform: 'uppercase',
      color: 'var(--kaid-silver)',
    }}>Photographed by Marlowe Vance · Paris · MMXXVI</div>
  </section>
);

/* ─── Atelier CTA strip — split with form preview ─────────────────────────── */
const AtelierStrip = () => (
  <section id="atelier" data-screen-label="Landing — Atelier" style={{
    padding: '128px 56px', borderTop: '0.5px solid var(--kaid-graphite)',
    background: 'var(--kaid-void)',
  }}>
    <div style={{
      maxWidth: 1440, margin: '0 auto',
      display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 96, alignItems: 'center',
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 32, maxWidth: 520 }}>
        <Eyebrow>The Atelier</Eyebrow>
        <h2 style={{
          fontFamily: 'var(--font-serif)', fontWeight: 300,
          fontSize: 'clamp(40px, 5vw, 72px)',
          letterSpacing: '0.04em', lineHeight: 1.0, color: 'var(--kaid-ivory)', margin: 0,
        }}>Book a fitting.<br/>By appointment.</h2>
        <p style={{
          fontFamily: 'var(--font-sans)', fontSize: 15, lineHeight: 1.9, fontWeight: 300,
          color: 'var(--kaid-silver)', margin: 0,
        }}>
          One look. One client. Hand-finished over four sittings between Paris and
          Milano. Fittings are reserved twelve weeks ahead.
        </p>
        <div style={{ display: 'flex', gap: 16, marginTop: 8 }}>
          <Button variant="primary">Request a fitting</Button>
          <Button variant="ghost">Speak with the atelier</Button>
        </div>
        <div style={{
          marginTop: 24, paddingTop: 28,
          borderTop: '0.5px solid var(--kaid-graphite)',
          display: 'flex', justifyContent: 'space-between', gap: 32,
        }}>
          {[
            ['Paris', '14 rue Saint-Honoré'],
            ['Milano', 'Via della Spiga 7'],
            ['By appointment', 'Tue — Sat · 11–19'],
          ].map(([t, sub], i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{
                fontFamily: 'var(--font-sans)', fontSize: 10, fontWeight: 500,
                letterSpacing: '0.22em', textTransform: 'uppercase',
                color: 'var(--kaid-gold)',
              }}>{t}</div>
              <div style={{
                fontFamily: 'var(--font-serif)', fontSize: 16, fontWeight: 300,
                color: 'var(--kaid-silver-bright)',
              }}>{sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Form preview card */}
      <div style={{
        background: 'var(--kaid-charcoal)',
        border: '0.5px solid var(--kaid-graphite)',
        borderRadius: 2, padding: 48,
        display: 'flex', flexDirection: 'column', gap: 24,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <Eyebrow>Fitting · Request</Eyebrow>
          <div style={{
            fontFamily: 'var(--font-sans)', fontSize: 10, letterSpacing: '0.2em',
            textTransform: 'uppercase', color: 'var(--kaid-silver)',
          }}>Step 01 / 03</div>
        </div>
        <Field label="Full name" placeholder="Your name" />
        <Field label="Email" type="email" placeholder="you@domain.com" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <Field label="City" placeholder="Paris" />
          <Field label="Look of interest" placeholder="No. 04 — Cathedral" />
        </div>
        <Field label="Note to the atelier" placeholder="Occasion, date, notes…" multiline />
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          marginTop: 8,
        }}>
          <div style={{
            fontFamily: 'var(--font-sans)', fontSize: 10, letterSpacing: '0.2em',
            textTransform: 'uppercase', color: 'var(--kaid-silver)',
          }}>Reply within 48 hours</div>
          <Button variant="primary">Continue</Button>
        </div>
      </div>
    </div>
  </section>
);

/* ─── Footer ──────────────────────────────────────────────────────────────── */
const FooterCol = ({ title, links }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
    <Eyebrow color="silver">{title}</Eyebrow>
    {links.map((l, i) => (
      <span key={i} style={{
        fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 300,
        color: 'var(--kaid-silver)', letterSpacing: '0.04em',
        cursor: 'pointer', transition: 'color 180ms cubic-bezier(0.2,0,0,1)',
      }}
      onMouseEnter={e => e.currentTarget.style.color = 'var(--kaid-ivory)'}
      onMouseLeave={e => e.currentTarget.style.color = 'var(--kaid-silver)'}>{l}</span>
    ))}
  </div>
);

const SiteFooter = () => (
  <footer data-screen-label="Landing — Footer" style={{
    borderTop: '0.5px solid var(--kaid-graphite)',
    background: 'var(--kaid-void)',
  }}>
    <div style={{
      maxWidth: 1440, margin: '0 auto', padding: '80px 56px',
      display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 64,
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 360 }}>
        <div style={{
          fontFamily: 'var(--font-serif)', fontWeight: 300, fontSize: 44,
          letterSpacing: '0.35em', color: 'var(--kaid-ivory)', lineHeight: 1,
          paddingLeft: '0.35em',
        }}>KAID</div>
        <div style={{
          fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 300,
          fontSize: 18, color: 'var(--kaid-gold)', letterSpacing: '0.02em', lineHeight: 1.5,
        }}>
          The quietest presence.<br/>The loudest memory.
        </div>
        <div style={{
          marginTop: 8, display: 'flex', flexDirection: 'column', gap: 10,
        }}>
          <div style={{
            fontFamily: 'var(--font-sans)', fontSize: 10, fontWeight: 500,
            letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'var(--kaid-silver)',
          }}>Correspondence</div>
          <div style={{
            display: 'flex', gap: 0, alignItems: 'stretch',
            border: '0.5px solid var(--kaid-graphite)',
          }}>
            <input placeholder="Your email" style={{
              flex: 1, background: 'transparent', border: 0, padding: '14px 16px',
              fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--kaid-ivory)',
              outline: 'none',
            }} />
            <button style={{
              background: 'transparent', border: 0, borderLeft: '0.5px solid var(--kaid-graphite)',
              padding: '0 22px', cursor: 'pointer',
              fontFamily: 'var(--font-sans)', fontSize: 10, fontWeight: 500,
              letterSpacing: '0.22em', textTransform: 'uppercase',
              color: 'var(--kaid-gold)',
            }}>Subscribe →</button>
          </div>
        </div>
      </div>
      <FooterCol title="Atelier" links={['Collections','Runway','Lookbook','Archive']} />
      <FooterCol title="Visit"   links={['Paris · 14 rue Saint-Honoré','Milano · Via della Spiga 7','By appointment','Hours']} />
      <FooterCol title="Contact" links={['atelier@kaid.fashion','+33 1 42 60 00 00','Press','Careers']} />
    </div>
    <div style={{ borderTop: '0.5px solid var(--kaid-graphite)' }}>
      <div style={{
        maxWidth: 1440, margin: '0 auto', padding: '24px 56px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontFamily: 'var(--font-sans)', fontSize: 10, fontWeight: 500,
        letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--kaid-silver)',
      }}>
        <div>© KAID Maison · MMXXVI</div>
        <div style={{ display: 'flex', gap: 32 }}>
          <span style={{ cursor: 'pointer' }}>Privacy</span>
          <span style={{ cursor: 'pointer' }}>Terms</span>
          <span style={{ cursor: 'pointer' }}>Cookies</span>
        </div>
      </div>
    </div>
  </footer>
);

Object.assign(window, {
  Manifesto, CollectionTeaser, RunwayBlock, LookbookTeaser, AtelierStrip, SiteFooter,
});
