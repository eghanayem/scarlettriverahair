// Bridal.jsx — Scarlett Rivera Hair (v3)
// Snapshot of the Bridal Hair Guide 2027: prices, policies, and its botanical art and centered price list

const BRIDAL_SERVICES = [
  { name: 'Bridal Preview', price: '$150', desc: '90-minute preview appointment to create and perfect your chosen style.' },
  { name: 'Bridal Hair (Wedding Day)', price: '$200', desc: 'Custom wedding day hairstyle of your choice (updo, half-up, glam waves, etc.), including placement of veil and/or hair accessories.' },
  { name: 'Bridal Second Look', price: '$150', desc: 'A style change between ceremony and reception for a fresh, new bridal look. *Hourly rate may apply.' },
  { name: 'Rehearsal Dinner: Blowout & Curls', price: '$90', desc: 'Blowout with soft curls. Perfect for prepping your hair for the big day.' },
  { name: 'Rehearsal Dinner: Updo', price: '$120', desc: 'An updo style for your rehearsal dinner look.' },
  { name: 'Bridal Concierge Service', price: 'Hourly Rate', desc: 'On-site personalized care for bride & bridal party after initial hair services are completed. Hourly rate will vary based on the length of time you choose to receive this service.' },
  { name: 'Bridal Party Hair', price: '$130', desc: 'Bridesmaids, mothers, or special guests. Choice of updo, half-up, or down styles.' },
  { name: 'Flower Girl', price: '$85', desc: 'Ages 10 and under.' },
  { name: 'Extensions', price: 'No Add-On Charge', desc: 'Rentals available for $150. Must return within 7 days of wedding date and you will receive $100 back. If not returned, you will not receive money back.' },
];

const POLICIES = [
  { title: 'Booking Fee & Contract', body: 'A signed contract and $150 booking fee are required to secure your date. Dates are booked first-come, first-served once both are received. *The booking fee is non-refundable and not added to the final balance.' },
  { title: 'Minimum Service Requirement', body: 'A minimum of $500 in total services is required for on-location bookings. *May be accommodated if under $500.' },
  { title: 'Travel', body: 'Price depends on location.' },
  { title: 'Payment', body: 'Final balance is due the week of the wedding. No exceptions. Accepted: Cash, Zelle, Venmo. *Gratuity is not included or expected, but always appreciated!' },
  { title: 'Cancellations', body: 'Cancellations made after booking forfeit the booking fee. Changes to service numbers must be finalized 14 days prior to the wedding.' },
];

function Bridal({ onNavigate }) {
  const [expanded, setExpanded] = React.useState(null);
  const isM = window.useIsMobile();

  return (
    <div style={{ background: 'var(--cream)' }}>

      {/* Page Header */}
      <div style={bStyles.headWrap}>
      <img src={(window.ASSET_BASE || '../../assets/') + 'bridal/sprig-corner.webp'} alt="" style={bStyles.floralRight} />
      <img src={(window.ASSET_BASE || '../../assets/') + 'bridal/sprig-stem.webp'} alt="" style={bStyles.floralLeft} />
      <div style={{ ...bStyles.pageHead, ...(isM ? { padding: 'var(--space-12) var(--space-5) var(--space-10)' } : {}) }}>
        <p style={bStyles.eyebrow}>Chicago Suburbs &amp; Beyond</p>
        <h1 style={{ ...bStyles.title, ...(isM ? { fontSize: 'var(--text-2xl)' } : {}) }}>Bridal Hair</h1>
        <p style={bStyles.tagline}>"Custom hairstyles that make you feel as beautiful as your love story"</p>
        <p style={bStyles.subtitle}>
          My goal is not only to create the perfect hairstyle for you, but to help make your wedding morning calm, seamless, and unforgettable.
        </p>
        <div style={bStyles.banner}>
          <span style={bStyles.bannerText}>✦ All Bridal Consultations Are Complimentary ✦</span>
        </div>
      </div>

      </div>

      {/* Services */}
      <div style={{ ...bStyles.section, ...(isM ? { padding: 'var(--space-13) 0' } : {}) }}>
        <div style={{ ...bStyles.inner, ...(isM ? { padding: '0 var(--space-5)' } : {}) }}>
          <p style={bStyles.secEye}>Pricing</p>
          <h2 style={bStyles.secTitle}>Bridal Hair Price List</h2>

          <div style={{ ...bStyles.grid, ...(isM ? { gridTemplateColumns: '1fr', gap: 'var(--space-3)' } : {}) }}>
            {BRIDAL_SERVICES.map((s, i) => (
              <div key={i} style={bStyles.card}>
                <h3 style={bStyles.cardName}>{s.name}</h3>
                <p style={bStyles.cardPrice}>{s.price}</p>
                <p style={bStyles.cardDesc}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Policies */}
      <div style={{ ...bStyles.policySection, ...(isM ? { padding: 'var(--space-13) 0' } : {}) }}>
        <div style={{ ...bStyles.inner, ...(isM ? { padding: '0 var(--space-5)' } : {}) }}>
          <p style={bStyles.secEye}>Before You Book</p>
          <h2 style={bStyles.secTitle}>Policies & Booking Details</h2>
          <p style={bStyles.policyIntro}>
            To provide you the best service possible, I kindly ask all bridal clients to review the following before booking.
          </p>
          <div style={bStyles.accordion}>
            {POLICIES.map((p, i) => (
              <div key={i} style={bStyles.accItem}>
                <h3>
                  <button type="button" style={bStyles.accTop} aria-expanded={expanded === i} aria-controls={'policy-' + i}
                    onClick={() => setExpanded(expanded === i ? null : i)}>
                    <span style={bStyles.accTitle}>{p.title}</span>
                    <span aria-hidden="true" style={bStyles.accChev}>{expanded === i ? '−' : '+'}</span>
                  </button>
                </h3>
                <p id={'policy-' + i} style={{ ...bStyles.accBody, ...(expanded === i ? {} : { display: 'none' }) }}>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{ ...bStyles.cta, ...(isM ? { padding: 'var(--space-13) 0' } : {}) }}>
        <img src={(window.ASSET_BASE || '../../assets/') + 'bridal/sprig-corner.webp'} alt="" style={{ ...bStyles.floralRight, opacity: 0.4 }} />
        <div style={{ ...bStyles.ctaInner, ...(isM ? { padding: '0 var(--space-5)' } : {}) }}>
          <p style={bStyles.ctaScript}>Ready to begin?</p>
          <p style={bStyles.ctaSub}>Let's make your wedding unforgettable!</p>
          <div style={bStyles.ctaActions}>
            <a href="mailto:scarlettriverahair@gmail.com" style={bStyles.ctaBtn}>
              Send a Bridal Inquiry
            </a>
            <a href="sms:+16305440608" style={bStyles.ctaPhone}>
              or text · 630-544-0608
            </a>
          </div>
        </div>
      </div>

    </div>
  );
}

const bStyles = {
  headWrap: {
    position: 'relative', overflow: 'hidden',
    borderBottom: 'var(--border-width) solid var(--bridal-line)',
  },
  // Original dogwood art, drawn for this site. Both stems run off the page, so keep them flush to the edges.
  floralRight: {
    position: 'absolute', top: 0, right: 0, width: 'clamp(9rem, 27vw, 22rem)', pointerEvents: 'none',
  },
  floralLeft: {
    position: 'absolute', bottom: 0, left: 0, width: 'clamp(0rem, calc(40vw - 16rem), 15rem)', pointerEvents: 'none',
  },
  pageHead: {
    position: 'relative', maxWidth: 1100, margin: '0 auto',
    padding: 'var(--space-18) var(--space-10) var(--space-18)',
    textAlign: 'center',
  },
  tagline: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'var(--text-lg)', fontStyle: 'italic', fontWeight: 300,
    color: 'var(--color-text-body)', marginBottom: 'var(--space-4)', lineHeight: 1.4,
  },
  socialRow: {
    display: 'flex', gap: 'var(--space-3)', justifyContent: 'center',
    flexWrap: 'wrap', marginBottom: 'var(--space-7)',
  },
  socialPill: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 500,
    letterSpacing: '0.1em', textTransform: 'uppercase',
    border: 'var(--border-width) solid var(--beige)', color: 'var(--color-text-muted)',
    padding: 'var(--space-2) var(--space-4)', borderRadius: 'var(--radius-pill)',
    textDecoration: 'none',
  },
  eyebrow: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 500,
    letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--bridal-mauve-text)',
    marginBottom: 'var(--space-3)',
  },
  title: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'var(--text-4xl)', fontWeight: 300, fontStyle: 'italic',
    color: 'var(--black)', marginBottom: 'var(--space-4)', lineHeight: 1.05,
    letterSpacing: '-0.01em',
  },
  subtitle: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', fontWeight: 300,
    lineHeight: 1.8, color: 'var(--color-text-muted)', marginBottom: 'var(--space-8)',
  },
  banner: {
    display: 'inline-block',
    background: 'var(--green-dark)', padding: 'var(--space-3) var(--space-7)', borderRadius: 'var(--radius-pill)',
  },
  bannerText: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 500,
    letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--mustard-light)',
  },
  section: { padding: 'var(--space-18) 0' },
  policySection: { background: 'var(--bridal-blush)', padding: 'var(--space-18) 0' },
  inner: { maxWidth: 1100, margin: '0 auto', padding: '0 var(--space-10)' },
  secEye: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 500,
    letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--bridal-mauve-text)',
    marginBottom: 'var(--space-2)', textAlign: 'center',
  },
  secTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'var(--text-2xl)', fontWeight: 400, letterSpacing: '0.04em', textTransform: 'uppercase',
    color: 'var(--black)', marginBottom: 'var(--space-9)', lineHeight: 1.15, textAlign: 'center',
  },
  grid: {
    display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)',
  },
  card: {
    background: 'var(--white)', padding: 'var(--space-8) var(--space-6)',
    border: 'var(--border-width) solid var(--bridal-line)', textAlign: 'center',
  },
  cardName: {
    fontFamily: 'var(--font-serif)', fontSize: 'var(--text-md)', fontWeight: 400,
    letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--black)', lineHeight: 1.25,
  },
  cardPrice: {
    fontFamily: 'var(--font-serif)', fontSize: 'var(--text-xl)', fontWeight: 400,
    color: 'var(--mustard-text)', margin: 'var(--space-2) 0 var(--space-3)', lineHeight: 1.1,
  },
  cardDesc: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', fontWeight: 300,
    lineHeight: 1.75, color: 'var(--color-text-muted)',
  },
  policyIntro: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', fontWeight: 300,
    color: 'var(--color-text-muted)', lineHeight: 1.75, margin: '0 auto var(--space-7)', maxWidth: 560, textAlign: 'center',
  },
  accordion: { maxWidth: 760, margin: '0 auto' },
  accItem: {
    borderBottom: 'var(--border-width) solid var(--bridal-line)', 
  },
  accTop: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%',
    background: 'none', border: 'none', padding: 'var(--space-5) 0', cursor: 'pointer', textAlign: 'left',
  },
  accTitle: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', fontWeight: 500,
    letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--black)',
  },
  accChev: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-md)', fontWeight: 300, color: 'var(--bridal-mauve-text)',
  },
  accBody: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', fontWeight: 300,
    lineHeight: 1.8, color: 'var(--color-text-muted)', paddingBottom: 'var(--space-5)', maxWidth: 620,
  },
  cta: { position: 'relative', overflow: 'hidden', background: 'var(--green-dark)', padding: 'var(--space-18) 0' },
  ctaInner: {
    position: 'relative', maxWidth: 1100, margin: '0 auto', padding: '0 var(--space-10)', textAlign: 'center',
  },
  ctaScript: {
    fontFamily: 'var(--font-script)',
    fontSize: 'var(--text-3xl)', color: 'var(--cream)', lineHeight: 1, marginBottom: 'var(--space-3)',
  },
  ctaSub: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', fontWeight: 300,
    color: 'rgba(245,240,230,0.8)', marginBottom: 'var(--space-7)',
  },
  ctaActions: {
    display: 'flex', gap: 'var(--space-5)', alignItems: 'center',
    justifyContent: 'center', flexWrap: 'wrap',
  },
  ctaPhone: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 500,
    letterSpacing: '0.1em', textTransform: 'uppercase',
    color: 'rgba(245,240,230,0.85)', textDecoration: 'none',
  },
  ctaBtn: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 500,
    letterSpacing: '0.1em', textTransform: 'uppercase',
    background: 'var(--mustard-light)', color: 'var(--green-dark)',
    border: 'none', borderRadius: 'var(--radius-pill)',
    padding: 'var(--space-3) var(--space-9)', cursor: 'pointer',
    textDecoration: 'none', display: 'inline-block',
  },
};

Object.assign(window, { Bridal });
