// About.jsx — Scarlett Rivera Hair (v4)
// Hero tagline + bio + personal note

function About({ onNavigate }) {
  const isM = window.useIsMobile();

  return (
    <div style={{ background: 'var(--cream)' }}>

      {/* HERO — attention-grabbing tagline */}
      <div style={{ ...aStyles.hero, ...(isM ? { padding: 'var(--space-13) var(--space-5) var(--space-11)' } : {}) }}>
        <div style={aStyles.heroContent}>
          <p style={aStyles.heroEye}>Chicago Suburbs</p>
          <h1 style={{ ...aStyles.heroHeadline, ...(isM ? { fontSize: 'var(--text-3xl)' } : {}) }}>
            Luxury cuts.<br /><em>Laidback vibes.</em>
          </h1>
          <p style={{ ...aStyles.heroSub, ...(isM ? { fontSize: 'var(--text-sm)', marginBottom: 'var(--space-7)' } : {}) }}>
            Precision cuts, bridal styling, and extensions tailored to you.
          </p>
          <div style={aStyles.heroActions}>
            <a href="https://nurootssalonanddayspa.com/book-online/" target="_blank" rel="noopener" style={aStyles.heroCta}>
              Book an Appointment
            </a>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div style={{ ...aStyles.strip, ...(isM ? { gap: 'var(--space-5)', padding: 'var(--space-4) var(--space-5)' } : {}) }}>
        {['Precision Cuts','Bridal Hair','Extensions','The Blowout Club'].map(s => (
          <div key={s} style={aStyles.stripItem}>
            <span style={aStyles.stripDot}>✦</span>
            <span style={aStyles.stripText}>{s}</span>
          </div>
        ))}
      </div>

      {/* Bio + Photo */}
      <div style={{ ...aStyles.bioSection, ...(isM ? aStyles.bioSectionM : {}) }}>
        <div style={aStyles.photoCol}>
          <img src={(window.ASSET_BASE || '../../assets/') + 'scarlett-standing.jpg'} alt="Scarlett Rivera" style={aStyles.photo} />
        </div>
        <div style={aStyles.textCol}>
          <p style={aStyles.eyebrow}>Scarlett Rivera Hair</p>
          <h2 style={{ ...aStyles.bioTitle, ...(isM ? { fontSize: 'var(--text-2xl)' } : {}) }}>Behind the Chair</h2>
          <p style={aStyles.bio}>
            From styling Barbies to transforming real-life hair, Scarlett's passion for beauty has always run deep. With over 12 years in the industry, Scarlett specializes in precision cuts and styles tailored to enhance your features and fit your lifestyle.
          </p>
          <p style={aStyles.bio}>
            As a Bellami-certified extensionist and smoothing treatment expert, she also has a love for creating beautiful bridal hair. Whether it's soft, romantic waves or an elegant updo, she will work with you to bring your dream wedding look to life.
          </p>
          <p style={aStyles.bio}>
            Scarlett's goal is to make you look and feel your absolute best while sharing stories and laughter along the way. When she's not behind the chair, you'll find her exploring new restaurants, perfecting her Pilates practice, enjoying a long scenic walk, or sippin' a nice espresso martini. Life's too short not to savor the moments!
          </p>
          <div style={aStyles.creds}>
            {[
              { label: '12+', sub: 'Years in the Industry' },
              { label: 'Bellami', sub: 'Certified Extensionist' },
              { label: 'Keratin', sub: 'Smoothing Expert' },
              { label: 'Chicago', sub: 'Suburbs' },
            ].map(c => (
              <div key={c.label} style={aStyles.cred}>
                <span style={aStyles.credLabel}>{c.label}</span>
                <span style={aStyles.credSub}>{c.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Personal Note */}
      <div style={{ ...aStyles.noteSection, ...(isM ? { padding: 'var(--space-13) 0' } : {}) }}>
        <div style={{ ...aStyles.noteInner, ...(isM ? { padding: '0 var(--space-5)' } : {}) }}>
          <p style={aStyles.noteEye}>In Her Words</p>
          <div style={aStyles.noteBody}>
            {[
              "Lots of new faces here on my new journey so I thought I'd take the time to reintroduce myself!",
              "I have had the privilege of creating, transforming, and connecting behind the chair for over a decade!",
              "There's nothing I don't like doing, well maybe color. And quite frankly, you probably wouldn't want me doing your color anyways. But don't worry, I got some girls for you! All jokes aside, I consider all hairstylists sculptors and that's what I love about this industry. Always changing, growing, learning.",
              "I decided to take the leap and go into business for myself and I can wholeheartedly say it's been the best thing I've ever done.",
              "Not everyone is gonna clap for you, and that's okay. Believing in yourself is all you need. So take this as a sign, trust your own potential and not only in a professional setting. You may just open some amazing doors.",
              "Whether it's a trim because you wanna keep your length, some extensions to give you that dream hair or a curated look for your special day; I hope to have the pleasure of having you in my chair ✨",
            ].map((p, i) => <p key={i} style={aStyles.notePara}>{p}</p>)}
            <p style={aStyles.noteSig}>
              With love,<br />
              <span style={aStyles.noteSigName}>Scarlett Rivera Hair 💛</span>
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}

const aStyles = {
  hero: {
    background: 'var(--cream)',
    padding: 'var(--space-24) var(--space-10) var(--space-20)',
    borderBottom: 'var(--border-width) solid var(--cream-warm)',
  },
  heroContent: {
    maxWidth: 1100, margin: '0 auto', textAlign: 'center',
  },
  heroEye: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 500,
    letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--mustard-text)',
    marginBottom: 'var(--space-5)',
  },
  heroHeadline: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'var(--text-5xl)', fontWeight: 300, fontStyle: 'normal',
    color: 'var(--black)', lineHeight: 1.0,
    letterSpacing: '-0.02em', marginBottom: 'var(--space-6)',
    textAlign: 'center',
  },
  heroSub: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-base)', fontWeight: 300,
    lineHeight: 1.8, color: 'var(--color-text-muted)', marginBottom: 'var(--space-9)',
    maxWidth: 540, textAlign: 'center', margin: '0 auto var(--space-9)',
  },
  heroActions: {
    display: 'flex', gap: 'var(--space-5)', alignItems: 'center', marginBottom: 'var(--space-5)',
    flexWrap: 'wrap', justifyContent: 'center',
  },
  heroCta: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 500,
    letterSpacing: '0.1em', textTransform: 'uppercase',
    background: 'var(--mustard)', color: 'var(--black)',
    padding: 'var(--space-3) var(--space-8)', borderRadius: 'var(--radius-pill)',
    textDecoration: 'none', whiteSpace: 'nowrap',
  },
  heroGhost: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 500,
    letterSpacing: '0.1em', textTransform: 'uppercase',
    color: 'var(--black)', textDecoration: 'underline',
    textUnderlineOffset: 3, whiteSpace: 'nowrap',
  },
  heroHandle: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 300,
    color: 'var(--color-text-muted)', letterSpacing: '0.04em', textAlign: 'center',
  },
  heroPhone: {
    display: 'block', marginTop: 'var(--space-3)',
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 500,
    letterSpacing: '0.12em', textTransform: 'uppercase',
    color: 'var(--mustard-text)', textDecoration: 'none', textAlign: 'center',
  },
  strip: {
    background: 'var(--green-dark)',
    display: 'flex', justifyContent: 'center', gap: 'var(--space-12)',
    padding: 'var(--space-5) var(--space-10)', flexWrap: 'wrap',
  },
  stripItem: { display: 'flex', alignItems: 'center', gap: 'var(--space-3)' },
  stripDot: { color: 'var(--mustard-light)', fontSize: 'var(--text-2xs)' },
  stripText: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 500,
    letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--cream)',
  },
  bioSection: {
    maxWidth: 1100, margin: '0 auto',
    padding: 'var(--space-18) var(--space-10)',
    display: 'grid', gridTemplateColumns: 'var(--size-col-photo) 1fr', gap: 'var(--space-18)', alignItems: 'start',
  },
  bioSectionM: {
    gridTemplateColumns: '1fr', gap: 'var(--space-8)', padding: 'var(--space-12) var(--space-5)',
  },
  photoCol: {},
  photo: {
    width: '100%', display: 'block', borderRadius: 'var(--radius-sm)',
    objectFit: 'cover', objectPosition: 'center top', maxHeight: 560,
  },
  textCol: { paddingTop: 'var(--space-2)' },
  eyebrow: {
    fontFamily: 'var(--font-wordmark)', fontSize: 'var(--text-lg)', fontWeight: 400, fontStyle: 'italic',
    color: 'var(--mustard-text)', marginBottom: 'var(--space-2)',
  },
  bioTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'var(--text-3xl)', fontWeight: 300, fontStyle: 'italic',
    color: 'var(--black)', marginBottom: 'var(--space-6)', lineHeight: 1.1,
  },
  bio: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', fontWeight: 300,
    lineHeight: 1.9, color: 'var(--color-text-body)', marginBottom: 'var(--space-5)',
  },
  creds: {
    display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)',
    marginTop: 'var(--space-9)', paddingTop: 'var(--space-8)', borderTop: 'var(--border-width) solid var(--beige)',
  },
  cred: { display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' },
  credLabel: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'var(--text-lg)', fontWeight: 400, color: 'var(--mustard-text)',
  },
  credSub: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 500,
    letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-text-muted)',
  },
  noteSection: { background: 'var(--green-dark)', padding: 'var(--space-18) 0' },
  noteInner: { maxWidth: 720, margin: '0 auto', padding: '0 var(--space-10)' },
  noteEye: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 500,
    letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--green-pale)',
    marginBottom: 'var(--space-8)', textAlign: 'center',
  },
  noteBody: { marginBottom: 'var(--space-10)' },
  notePara: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', fontWeight: 300,
    lineHeight: 1.9, color: 'rgba(245,240,230,0.8)', marginBottom: 'var(--space-4)',
  },
  noteSig: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', fontWeight: 300,
    color: 'rgba(245,240,230,0.8)', marginTop: 'var(--space-7)', lineHeight: 1.6,
  },
  noteSigName: {
    fontFamily: 'var(--font-wordmark)',
    fontSize: 'var(--text-lg)', fontWeight: 400, fontStyle: 'italic', color: 'var(--mustard-light)',
  },
  noteSocial: {
    borderTop: 'var(--border-width) solid rgba(245,240,230,0.12)',
    paddingTop: 'var(--space-7)', textAlign: 'center',
  },
  noteSocialText: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', fontWeight: 300,
    color: 'rgba(245,240,230,0.8)', marginBottom: 'var(--space-4)', letterSpacing: '0.04em',
  },
  noteSocialLinks: { display: 'flex', gap: 'var(--space-3)', justifyContent: 'center', flexWrap: 'wrap' },
  socialPill: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 500,
    letterSpacing: '0.12em', textTransform: 'uppercase',
    border: 'var(--border-width) solid rgba(245,240,230,0.25)',
    color: 'rgba(245,240,230,0.85)',
    padding: 'var(--space-2) var(--space-5)', borderRadius: 'var(--radius-pill)',
    textDecoration: 'none',
  },
};

Object.assign(window, { About });
