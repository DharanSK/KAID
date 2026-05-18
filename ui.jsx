/* eslint-disable */
/* KAID UI primitives — buttons, tags, avatars, fields, eyebrow, section, look-image */

const Button = ({ variant = 'primary', children, onClick, type, style, ...rest }) => {
  const base = {
    fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: 11,
    letterSpacing: '0.15em', textTransform: 'uppercase',
    padding: '14px 32px', borderRadius: 0, border: '1px solid transparent',
    cursor: 'pointer', transition: 'all 180ms cubic-bezier(0.2,0,0,1)',
    ...style,
  };
  const v = {
    primary: { background: 'var(--kaid-gold)', color: 'var(--kaid-void)' },
    outline: { background: 'transparent', color: 'var(--kaid-gold)', borderColor: 'var(--kaid-gold)' },
    ghost:   { background: 'transparent', color: 'var(--kaid-silver)', borderColor: 'var(--kaid-graphite)' },
  }[variant];
  const hover = {
    primary: { background: 'var(--kaid-gold-pale)' },
    outline: { background: 'var(--kaid-gold)', color: 'var(--kaid-void)' },
    ghost:   { color: 'var(--kaid-ivory)', borderColor: 'var(--kaid-silver)' },
  }[variant];
  const [h, setH] = React.useState(false);
  return (
    <button
      type={type || 'button'}
      onClick={onClick}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ ...base, ...v, ...(h ? hover : null) }}
      {...rest}
    >{children}</button>
  );
};

const Tag = ({ children, variant = 'default' }) => {
  const styles = {
    default: { color: 'var(--kaid-silver)', borderColor: 'var(--kaid-graphite)', background: 'transparent' },
    gold:    { color: 'var(--kaid-gold)',   borderColor: 'var(--kaid-gold)',     background: 'transparent' },
    solid:   { color: 'var(--kaid-void)',   borderColor: 'var(--kaid-gold)',     background: 'var(--kaid-gold)' },
  }[variant];
  return (
    <span style={{
      fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: 10,
      letterSpacing: '0.18em', textTransform: 'uppercase',
      padding: '6px 12px', borderRadius: 2, border: '0.5px solid', ...styles,
    }}>{children}</span>
  );
};

const Avatar = ({ initials, size = 40 }) => (
  <div style={{
    width: size, height: size, borderRadius: '50%',
    border: '1px solid var(--kaid-gold)', background: 'var(--kaid-charcoal)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: 'var(--font-serif)', fontWeight: 400,
    fontSize: size * 0.4, color: 'var(--kaid-silver-bright)',
  }}>{initials}</div>
);

const Field = ({ label, type = 'text', placeholder, value, onChange, multiline, name }) => {
  const [focus, setFocus] = React.useState(false);
  const inputStyle = {
    background: 'var(--kaid-charcoal)',
    border: `1px solid ${focus ? 'var(--kaid-gold)' : 'var(--kaid-graphite)'}`,
    borderRadius: 0, padding: '12px 16px',
    fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--kaid-ivory)',
    outline: 'none', width: '100%', boxSizing: 'border-box',
    transition: 'border-color 180ms cubic-bezier(0.2,0,0,1)',
  };
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <span style={{
        fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: 10,
        letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--kaid-silver)',
      }}>{label}</span>
      {multiline ? (
        <textarea name={name} placeholder={placeholder} value={value} onChange={onChange}
                  onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
                  rows={3} style={{ ...inputStyle, resize: 'vertical', fontFamily: 'var(--font-sans)' }} />
      ) : (
        <input name={name} type={type} placeholder={placeholder} value={value} onChange={onChange}
               onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} style={inputStyle} />
      )}
    </label>
  );
};

const Eyebrow = ({ children, color = 'gold' }) => (
  <div style={{
    fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: 10,
    letterSpacing: '0.2em', textTransform: 'uppercase',
    color: color === 'gold' ? 'var(--kaid-gold)' : 'var(--kaid-silver)',
  }}>{children}</div>
);

const Section = ({ children, style }) => (
  <section style={{
    padding: '96px 56px', maxWidth: 1440, margin: '0 auto',
    boxSizing: 'border-box', ...style,
  }}>{children}</section>
);

const Rule = ({ width = '100%' }) => (
  <div style={{ width, height: 0, borderTop: '0.5px solid var(--kaid-graphite)' }} />
);

/* LookImage — renders a real studio shot, with KAID's signature treatment:
   slight desaturation, gold-warm highlights, dark vignette + bottom protection. */
const LookImage = ({ src, ratio = '3/4', objectPosition = '50% 25%', overlay = true }) => {
  return (
    <div style={{
      position: 'relative', aspectRatio: ratio, width: '100%',
      background: 'var(--kaid-charcoal)', overflow: 'hidden',
    }}>
      {src && (
        <img src={src} alt="" style={{
          position: 'absolute', inset: 0, width: '100%', height: '100%',
          objectFit: 'cover', objectPosition,
          filter: 'saturate(0.85) contrast(1.05)',
          display: 'block',
        }} />
      )}
      {overlay && (
        <>
          {/* warm gold pull in highlights */}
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
          {/* bottom protection gradient */}
          <div style={{
            position: 'absolute', inset: 'auto 0 0 0', height: '35%',
            background: 'linear-gradient(to top, rgba(8,8,8,0.85), transparent)',
            pointerEvents: 'none',
          }} />
        </>
      )}
    </div>
  );
};

Object.assign(window, { Button, Tag, Avatar, Field, Eyebrow, Section, Rule, LookImage });
