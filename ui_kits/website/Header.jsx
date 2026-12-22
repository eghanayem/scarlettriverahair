// Header.jsx — Scarlett Rivera Hair (v3)
// 3-page nav: About, Behind the Chair, Bridal + external Book button

function Header({ activePage, onNavigate }) {
  const links = [
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'bridal', label: 'Bridal' },
  ];

  const isM = window.useIsMobile();
  // Real links, so keyboards, "open in new tab" and search engines all work. In the one-page preview,
  // onNavigate swaps the page instead of loading a new one.
  const href = id => (window.pageHref ? window.pageHref(id) : '#' + id);
  const go = id => e => { if (onNavigate) { e.preventDefault(); onNavigate(id); } };

  return (
    <header style={hStyles.wrap}>
      <div style={{ ...hStyles.inner, ...(isM ? hStyles.innerM : {}) }}>
        <a href={href('about')} onClick={go('about')} style={hStyles.logo}>
          <span style={{ ...hStyles.logoText, ...(isM ? { fontSize: 'var(--text-lg)' } : {}) }}>Scarlett Rivera Hair</span>
        </a>
        <nav aria-label="Main" style={{ ...hStyles.nav, ...(isM ? hStyles.navM : {}) }}>
          {links.map(l => (
            <a key={l.id} href={href(l.id)} onClick={go(l.id)}
              aria-current={activePage === l.id ? 'page' : undefined}
              style={{ ...hStyles.link, ...(activePage === l.id ? hStyles.linkActive : {}) }}>
              {l.label}
            </a>
          ))}
        </nav>
        <a href="https://nurootssalonanddayspa.com/book-online/" target="_blank" rel="noopener"
          style={{ ...hStyles.bookBtn, ...(isM ? { padding: 'var(--space-2) var(--space-4)', fontSize: 'var(--text-2xs)' } : {}) }}>
          Book Now
        </a>
      </div>
    </header>
  );
}

const hStyles = {
  wrap: {
    position: 'sticky', top: 0, zIndex: 100,
    background: 'rgba(245,240,230,0.97)',
    backdropFilter: 'blur(var(--space-2))',
    borderBottom: 'var(--border-width) solid var(--cream-warm)',
  },
  inner: {
    maxWidth: 1100, margin: '0 auto',
    padding: '0 var(--space-10)', height: 68,
    display: 'flex', alignItems: 'center', gap: 'var(--space-10)',
  },
  logo: {
    textDecoration: 'none', marginRight: 'auto',
  },
  logoText: {
    fontFamily: 'var(--font-wordmark)',
    fontSize: 'var(--text-xl)', fontWeight: 400, fontStyle: 'italic',
    color: 'var(--black)', whiteSpace: 'nowrap', lineHeight: 1,
  },
  innerM: {
    height: 'auto', padding: 'var(--space-3) var(--space-5)',
    flexWrap: 'wrap', gap: 'var(--space-3)', justifyContent: 'space-between',
  },
  nav: { display: 'flex', gap: 'var(--space-7)' },
  navM: {
    order: 3, width: '100%', gap: 'var(--space-5)',
    justifyContent: 'space-between',
    overflowX: 'auto', paddingTop: 'var(--space-1)',
  },
  link: {
    fontFamily: 'var(--font-sans)',
    fontSize: 'var(--text-2xs)', fontWeight: 500,
    letterSpacing: '0.12em', textTransform: 'uppercase',
    color: 'var(--color-text-muted)', textDecoration: 'none',
    padding: 'var(--space-2) 0', whiteSpace: 'nowrap',
    transition: 'color 200ms',
  },
  linkActive: { color: 'var(--black)' },
  bookBtn: {
    fontFamily: 'var(--font-sans)',
    fontSize: 'var(--text-2xs)', fontWeight: 500,
    letterSpacing: '0.12em', textTransform: 'uppercase',
    background: 'var(--mustard)', color: 'var(--black)',
    padding: 'var(--space-3) var(--space-6)', borderRadius: 'var(--radius-pill)',
    textDecoration: 'none', whiteSpace: 'nowrap',
    transition: 'opacity 200ms',
  },
};

Object.assign(window, { Header });
