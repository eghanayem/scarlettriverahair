// Footer.jsx — Scarlett Rivera Hair (v3)
// Logo, nav links, social icons, email

function Footer({ onNavigate }) {
  const isM = window.useIsMobile();
  // Real links, so keyboards, "open in new tab" and search engines all work. In the one-page preview,
  // onNavigate swaps the page instead of loading a new one.
  const href = id => (window.pageHref ? window.pageHref(id) : '#' + id);
  const go = id => e => { if (onNavigate) { e.preventDefault(); onNavigate(id); } };
  // Copyright year follows the visitor's calendar, so it rolls over every January 1 on its own.
  const [year, setYear] = React.useState(window.BUILD_YEAR || new Date().getFullYear());
  React.useEffect(() => setYear(new Date().getFullYear()), []);
  const icons = {
    instagram: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/></svg>,
    facebook:  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>,
    tiktok:    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.17 8.17 0 0 0 4.78 1.52V6.74a4.85 4.85 0 0 1-1.01-.05z"/></svg>,
    linkedin:  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>,
  };

  return (
    <footer style={ftStyles.wrap}>
      <div style={{ ...ftStyles.inner, ...(isM ? { padding: 'var(--space-10) var(--space-5) var(--space-7)', gap: 'var(--space-7)' } : {}) }}>
        {/* Logo + tagline */}
        <div style={ftStyles.brand}>
          <a href={href('about')} onClick={go('about')} style={ftStyles.logoText}>Scarlett Rivera Hair</a>
          <p style={ftStyles.tagline}>Hair Stylist · Bridal Artist · Extensionist</p>
          <p style={ftStyles.location}>Nu Roots Salon &amp; Day Spa · Wheaton, IL</p>
        </div>

        {/* Nav */}
        <nav aria-label="Footer" style={ftStyles.nav}>
          {[['about','About'],['services','Services'],['gallery','Gallery'],['bridal','Bridal']].map(([id, label]) => (
            <a key={id} href={href(id)} onClick={go(id)} style={ftStyles.navLink}>{label}</a>
          ))}
        </nav>

        {/* Social + contact */}
        <div style={ftStyles.socialCol}>
          <p style={ftStyles.socialHead}>CONTACT ME</p>
          <div style={ftStyles.social}>
            {[
              { label: 'Instagram', icon: icons.instagram, href: 'https://www.instagram.com/scarlettriverahair/' },
              { label: 'TikTok', icon: icons.tiktok, href: 'https://www.tiktok.com/@scarlettriverahair' },
              { label: 'Facebook', icon: icons.facebook, href: 'https://www.facebook.com/p/Scarlett-Rivera-Hair-61577646897809/' },
              { label: 'LinkedIn', icon: icons.linkedin, href: 'https://www.linkedin.com/in/scarlett-rivera-05a650101' },
            ].map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener"
                aria-label={s.label} style={ftStyles.iconLink} title={s.label}>
                {s.icon}
              </a>
            ))}
          </div>
          <a href="sms:+16305440608" style={ftStyles.phoneLink}>
            Text 630-544-0608
          </a>
          <a href="mailto:scarlettriverahair@gmail.com" style={ftStyles.emailLink}>
            scarlettriverahair@gmail.com
          </a>
        </div>
      </div>

      <div style={ftStyles.bottom}>
        <p style={ftStyles.copy}>© {year} Scarlett Rivera Hair LLC · All rights reserved</p>
      </div>
    </footer>
  );
}

const ftStyles = {
  wrap: { background: 'var(--black)', color: 'var(--cream)' },
  inner: {
    maxWidth: 1100, margin: '0 auto',
    padding: 'var(--space-13) var(--space-10) var(--space-9)',
    display: 'flex', alignItems: 'flex-start',
    gap: 'var(--space-16)', flexWrap: 'wrap',
  },
  brand: { flex: '1 1 var(--size-col-brand)' },
  logoText: {
    fontFamily: 'var(--font-wordmark)',
    fontSize: 'var(--text-xl)', fontWeight: 400, fontStyle: 'italic',
    color: 'var(--cream)', whiteSpace: 'nowrap',
    display: 'block', marginBottom: 'var(--space-2)', textDecoration: 'none',
  },
  tagline: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 300,
    letterSpacing: '0.08em', color: 'rgba(245,240,230,0.7)', marginBottom: 'var(--space-2)',
  },
  location: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 300,
    color: 'rgba(245,240,230,0.7)', marginBottom: 'var(--space-3)',
  },
  socialNote: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 300,
    color: 'rgba(245,240,230,0.7)', fontStyle: 'italic',
  },
  socialCol: { display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' },
  socialHead: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 600,
    letterSpacing: '0.16em', textTransform: 'uppercase',
    color: 'rgba(245,240,230,0.65)', marginBottom: 'var(--space-1)',
  },
  social: { display: 'flex', gap: 'var(--space-4)', alignItems: 'center' },
  inquiryNote: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 300,
    fontStyle: 'italic', color: 'rgba(245,240,230,0.65)',
  },
  nav: {
    display: 'flex', flexDirection: 'column', gap: 'var(--space-3)',
  },
  navLink: {
    fontFamily: 'var(--font-sans)',
    fontSize: 'var(--text-2xs)', fontWeight: 300,
    letterSpacing: '0.08em',
    color: 'rgba(245,240,230,0.8)',
    textDecoration: 'none',
    transition: 'color 200ms',
  },
  social: {
    display: 'flex', alignItems: 'center', gap: 'var(--space-4)', flexWrap: 'wrap',
  },
  iconLink: {
    color: 'rgba(245,240,230,0.8)',
    transition: 'color 200ms',
    display: 'flex',
    textDecoration: 'none',
  },
  phoneLink: {
    fontFamily: 'var(--font-sans)',
    fontSize: 'var(--text-2xs)', fontWeight: 300,
    letterSpacing: '0.06em',
    color: 'rgba(245,240,230,0.8)', textDecoration: 'none',
    marginLeft: 'var(--space-1)',
  },
  emailLink: {
    fontFamily: 'var(--font-sans)',
    fontSize: 'var(--text-2xs)', fontWeight: 300,
    letterSpacing: '0.06em',
    color: 'rgba(245,240,230,0.8)',
    textDecoration: 'none',
    marginLeft: 'var(--space-1)',
  },
  bottom: {
    maxWidth: 1100, margin: '0 auto',
    padding: 'var(--space-4) var(--space-10)',
    borderTop: 'var(--border-width) solid rgba(245,240,230,0.08)',
  },
  copy: {
    fontFamily: 'var(--font-sans)',
    fontSize: 'var(--text-2xs)', fontWeight: 300,
    color: 'rgba(245,240,230,0.6)',
    letterSpacing: '0.06em',
  },
};

Object.assign(window, { Footer });
