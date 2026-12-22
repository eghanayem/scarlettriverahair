// App.jsx: page shell shared by the preview (index.html) and the real website (tools/build-site.js)

window.useIsMobile = function (bp) {
  bp = bp || 760;
  // Prerendered pages start from the desktop layout, then switch before the page is shown.
  const [m, setM] = React.useState(window.PRERENDERED ? false : window.innerWidth <= bp);
  React.useLayoutEffect(() => {
    const f = () => setM(window.innerWidth <= bp);
    f();
    window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, [bp]);
  return m;
};

function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: 'var(--space-24) var(--space-5)' }}>
      <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-3xl)', fontWeight: 300, fontStyle: 'italic', marginBottom: 'var(--space-4)' }}>Page not found</h1>
      <a href={window.pageHref ? window.pageHref('about') : '#about'} style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-base)' }}>Back to the home page</a>
    </div>
  );
}

function SitePage({ page, onNavigate }) {
  const Page = { services: window.Services, gallery: window.Gallery, bridal: window.Bridal, 404: NotFound }[page] || window.About;
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header activePage={page} onNavigate={onNavigate} />
      <main id="main" tabIndex={-1} style={{ flex: 1, outline: 'none' }}>
        <Page onNavigate={onNavigate} />
      </main>
      <Footer onNavigate={onNavigate} />
    </div>
  );
}

Object.assign(window, { SitePage });
