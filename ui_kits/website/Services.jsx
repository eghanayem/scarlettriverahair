// Services.jsx — Scarlett Rivera Hair (v2)
// Full service menu with real prices, descriptions, categories

const SERVICE_CATEGORIES = [
  {
    label: 'Haircuts',
    items: [
      {
        name: 'Signature Cut & Style',
        price: '$75',
        desc: 'Experience a haircut tailored to complement your features and lifestyle, finished with a professional blow-out for effortlessly polished, salon-perfect hair. Includes wash, haircut, and blowout.',
      },
      {
        name: 'Signature Cut & Style',
        tag: 'Extra Time',
        price: '$90',
        desc: 'All the same things the Signature Cut & Style offers, but allowing more time for those who are looking for a transformation or have thick, long hair. Includes wash & blowout.',
      },
      {
        name: 'The Revival Cut & Style',
        price: '$100',
        desc: 'Bring your hair back to life with a luxurious experience featuring an Epres restorative treatment, relaxing shampoo, deep conditioning, precision haircut, and a flawless blowout.',
      },
      {
        name: 'Clipper Cut',
        price: '$55',
        desc: 'A clean, precise cut using clippers, ideal for fades, tapers, and short, structured styles. Designed for low-maintenance looks with clipper work and light detailing. No 0 fades or shaved designs. No blow-dry included.',
      },
      {
        name: 'Bang or Neck Trim',
        price: 'Complimentary',
        desc: 'This express service tidies up your fringe or cleans up the neckline to maintain shape and style.',
      },
    ],
  },
  {
    label: 'Styling',
    items: [
      {
        name: 'Classic Blowout',
        price: '$60',
        desc: 'A timeless styling service that leaves your hair smooth, voluminous, and flawlessly finished. Perfect for any occasion, delivering lasting shine and effortless movement.',
      },
      {
        name: 'Luxe Blowout',
        tag: 'Includes Hot Tool',
        price: '$75',
        desc: 'Elevate your style with a classic blowout featuring styling using hot tools. From voluminous curls to sleek straight finishes, with long-lasting texture, body, and shine.',
      },
      {
        name: 'Color Finish',
        price: '$50',
        desc: 'Complete your color transformation with the perfect finishing touch. Includes a professional blowout following your color service, designed to enhance your new hue with shine, movement, and a flawless finish.',
      },
      {
        name: 'Wash & Diffuse Style',
        price: '$50',
        desc: 'Bring your curls to life with a nourishing wash and diffuse service. Luxurious shampoo and conditioning, followed by hydrating product to define and enhance your natural texture. Finished with diffuser drying tailored to your curl pattern for soft, bouncy curls full of life.',
      },
      {
        name: 'Special Occasion Style',
        price: '$130',
        desc: 'Whether you want an updo, half-up, or glamorous waves, this ensures a stunning, lasting style perfect for weddings, events, or a night out. Please note: this service does not include a shampoo or blowout.',
      },
    ],
  },
  {
    label: 'Extensions',
    items: [
      {
        name: 'Extensions',
        price: 'Prices vary',
        note: 'upon consultation',
        desc: 'Scarlett is a Bellami-certified extensionist offering a range of extension methods. A complimentary consultation is required to discuss the best method, length, color match, and maintenance plan for your hair.',
      },
    ],
  },
  {
    label: 'Treatments',
    items: [
      {
        name: 'High Gloss Treatment + Haircut',
        price: '$120',
        desc: 'A shine-boosting gloss treatment paired with a precision haircut. The gloss refreshes tone, seals the cuticle, and leaves hair with a glass-like finish. Includes wash, gloss, haircut, and blowout.',
      },
      {
        name: 'High Gloss Treatment + Blowout',
        price: '$100',
        desc: 'A shine-boosting gloss treatment finished with a smooth, voluminous blowout. Refreshes tone, seals the cuticle, and adds lasting shine and slip. Includes wash, gloss, and blowout.',
      },
      {
        name: 'Keratin Express',
        price: '$200+',
        desc: 'A smoothing treatment that reduces frizz and cuts drying time. Results last approximately 2–3 months.',
        note: '*Price subject to change depending on length and density',
      },
      {
        name: 'Full Keratin',
        price: '$350+',
        desc: 'A full keratin smoothing treatment for long-lasting frizz control and silky, manageable hair. Results last 4–6 months.',
        note: '*Price subject to change depending on length and density',
      },
      {
        name: 'Vitalshot',
        price: '$20',
        desc: 'An intensive in-salon treatment that delivers deep nourishment and moisture to strengthen and revive dull, dry hair.',
      },
      {
        name: 'Epres Bond Repair',
        price: '$20',
        desc: 'Patented bond repair technology that restores damaged hair by rebuilding broken disulfide bonds from chemical, heat, or mechanical damage.',
      },
      {
        name: 'K18',
        price: '$20',
        desc: 'A biomimetic hair science treatment that reconnects broken keratin chains to reverse damage from color, bleach, and heat.',
      },
      {
        name: 'Conditioning Treatment',
        price: '$20',
        desc: 'A customized deep conditioning treatment tailored to your hair\'s needs and texture, leaving hair soft, healthy, and hydrated.',
      },
    ],
  },
];

function Services({ onNavigate }) {
  const [activeTab, setActiveTab] = React.useState('Haircuts');
  const [expandedIdx, setExpandedIdx] = React.useState(null);
  const isM = window.useIsMobile();

  return (
    <section style={svcStyles.wrap}>
      <div style={{ ...svcStyles.inner, ...(isM ? { padding: '0 var(--space-5)' } : {}) }}>

        {/* Header */}
        <div style={svcStyles.header}>
          <p style={svcStyles.eyebrow}>Behind the Chair</p>
          <h1 style={{ ...svcStyles.title, ...(isM ? { fontSize: 'var(--text-2xl)' } : {}) }}>Services</h1>
        </div>

        {/* Tabs */}
        <div style={{ ...svcStyles.tabs, ...(isM ? { overflowX: 'auto' } : {}) }}>
          {SERVICE_CATEGORIES.map(s => (
            <button key={s.label} type="button" aria-pressed={activeTab === s.label}
              style={{ ...svcStyles.tab, ...(isM ? { padding: 'var(--space-3) var(--space-4)' } : {}), ...(activeTab === s.label ? svcStyles.tabActive : {}) }}
              onClick={() => { setActiveTab(s.label); setExpandedIdx(null); }}>
              {s.label}
            </button>
          ))}
        </div>

        {/* Items */}
        {SERVICE_CATEGORIES.map(cat => (
          <div key={cat.label} style={{ ...svcStyles.list, ...(cat.label === activeTab ? {} : { display: 'none' }) }}>
            <h2 style={svcStyles.srOnly}>{cat.label}</h2>
            {cat.items.map((item, i) => {
              const open = cat.label === activeTab && expandedIdx === i;
              const id = 'svc-' + cat.label.toLowerCase() + '-' + i;
              return (
                <div key={i} style={svcStyles.item}>
                  <h3>
                    <button type="button" style={svcStyles.itemTop} aria-expanded={open} aria-controls={id}
                      onClick={() => setExpandedIdx(open ? null : i)}>
                      <span style={svcStyles.itemLeft}>
                        <span style={svcStyles.itemName}>{item.name}</span>
                        {item.tag && <span style={svcStyles.itemTag}>{item.tag}</span>}
                      </span>
                      <span style={svcStyles.itemRight}>
                        <span style={svcStyles.itemPrice}>{item.price}</span>
                        {item.note && !isM && <span style={svcStyles.itemPriceNote}>{item.note}</span>}
                        <span aria-hidden="true" style={svcStyles.chevron}>{open ? '−' : '+'}</span>
                      </span>
                    </button>
                  </h3>
                  <div id={id} style={{ ...svcStyles.itemDesc, ...(open ? {} : { display: 'none' }) }}>
                    <p style={svcStyles.descText}>{item.desc}</p>
                    {item.note && <p style={svcStyles.descNote}>{item.note}</p>}
                  </div>
                </div>
              );
            })}
          </div>
        ))}

        <div style={{ textAlign: 'center', padding: 'var(--space-10) 0 var(--space-13)' }}>
          <a href="https://nurootssalonanddayspa.com/book-online/" target="_blank" rel="noopener"
            style={{ ...svcStyles.bookBtn, textDecoration: 'none', display: 'inline-block' }}>
            Book an Appointment
          </a>
        </div>
      </div>

      {/* ── Blowout Club ────────────────────────────── */}
      <div style={{ ...svcStyles.clubWrap, ...(isM ? { padding: 'var(--space-14) 0' } : {}) }}>
        <div style={{ ...svcStyles.clubInner, ...(isM ? { padding: '0 var(--space-5)' } : {}) }}>
          <div style={svcStyles.clubHeader}>
            <p style={svcStyles.clubScript}>The</p>
            <h2 style={svcStyles.clubTitle}>BLOWOUT CLUB</h2>
            <p style={svcStyles.clubSub}>
              Choose the membership that best fits your vibe, because feelin' good shouldn't just be a once in a while thing ✨
            </p>
          </div>

          <div style={{ ...svcStyles.clubGrid, ...(isM ? { gridTemplateColumns: '1fr' } : {}) }}>
            {/* Signature plans */}
            <div style={svcStyles.clubCard}>
              <p style={svcStyles.clubTier}>Signature</p>
              <p style={svcStyles.clubPlanName}>Double Dose</p>
              <ul style={svcStyles.clubPerks}>
                <li style={svcStyles.clubPerk}>2 Blowouts per month</li>
                <li style={svcStyles.clubPerk}>2 Conditioning treatments</li>
                <li style={svcStyles.clubPerk}>Credits valid 30 days</li>
              </ul>
              <div style={svcStyles.clubPricing}>
                <span style={svcStyles.clubPrice}>$110</span>
                <span style={svcStyles.clubSaving}>saving $50</span>
              </div>
              <p style={svcStyles.clubValue}>*valued at $160</p>
            </div>

            <div style={svcStyles.clubCard}>
              <p style={svcStyles.clubTier}>Signature</p>
              <p style={svcStyles.clubPlanName}>Weekly Fix</p>
              <ul style={svcStyles.clubPerks}>
                <li style={svcStyles.clubPerk}>4 Blowouts per month</li>
                <li style={svcStyles.clubPerk}>4 Conditioning treatments</li>
                <li style={svcStyles.clubPerk}>Credits valid 60 days · roll 1 over</li>
              </ul>
              <div style={svcStyles.clubPricing}>
                <span style={svcStyles.clubPrice}>$250</span>
                <span style={svcStyles.clubSaving}>saving $70</span>
              </div>
              <p style={svcStyles.clubValue}>*valued at $320</p>
            </div>

            <div style={svcStyles.clubCard}>
              <p style={svcStyles.clubTier}>Luxe</p>
              <p style={svcStyles.clubPlanName}>Double Dose + Hot Tool</p>
              <ul style={svcStyles.clubPerks}>
                <li style={svcStyles.clubPerk}>2 Blowouts per month</li>
                <li style={svcStyles.clubPerk}>2 Conditioning treatments</li>
                <li style={svcStyles.clubPerk}>Hot tool finish included</li>
                <li style={svcStyles.clubPerk}>Credits valid 30 days</li>
              </ul>
              <div style={svcStyles.clubPricing}>
                <span style={svcStyles.clubPrice}>$140</span>
                <span style={svcStyles.clubSaving}>saving $50</span>
              </div>
              <p style={svcStyles.clubValue}>*valued at $190</p>
            </div>

            <div style={svcStyles.clubCard}>
              <p style={svcStyles.clubTier}>Luxe</p>
              <p style={svcStyles.clubPlanName}>Weekly Fix + Hot Tool</p>
              <ul style={svcStyles.clubPerks}>
                <li style={svcStyles.clubPerk}>4 Blowouts per month</li>
                <li style={svcStyles.clubPerk}>4 Conditioning treatments</li>
                <li style={svcStyles.clubPerk}>Hot tool finish included</li>
                <li style={svcStyles.clubPerk}>Credits valid 60 days · roll 1 over</li>
              </ul>
              <div style={svcStyles.clubPricing}>
                <span style={svcStyles.clubPrice}>$310</span>
                <span style={svcStyles.clubSaving}>saving $70</span>
              </div>
              <p style={svcStyles.clubValue}>*valued at $380</p>
            </div>
          </div>

          <div style={svcStyles.clubRules}>
            <p style={svcStyles.clubRulesTitle}>How It Works</p>
            <div style={{ ...svcStyles.clubRuleGrid, ...(isM ? { gridTemplateColumns: '1fr' } : {}) }}>
              {[
                { icon: '💳', text: 'Month to month, no auto-renewal. You won\'t be charged until you book your first appointment each month.' },
                { icon: '🗓️', text: 'Choose your plan and book your first appointment. The monthly fee is charged day-of your first blowout.' },
                { icon: '⏰', text: 'No-shows or cancellations under 24 hours count as a used blowout.' },
                { icon: '💨', text: 'Double Dose credits expire after 30 days. Weekly Fix credits expire after 60 days. Roll one over.' },
              ].map((r, i) => (
                <div key={i} style={svcStyles.clubRule}>
                  <span aria-hidden="true" style={svcStyles.clubRuleIcon}>{r.icon}</span>
                  <span style={svcStyles.clubRuleText}>{r.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: 'var(--space-10)' }}>
            <a href="https://nurootssalonanddayspa.com/book-online/" target="_blank" rel="noopener" style={svcStyles.clubJoinBtn}>
              Join the Club!
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const svcStyles = {
  wrap: { background: 'var(--cream)', paddingTop: 'var(--space-20)' },
  inner: { maxWidth: 900, margin: '0 auto', padding: '0 var(--space-12)' },
  header: { textAlign: 'center', marginBottom: 'var(--space-12)' },
  eyebrow: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 500,
    letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--mustard-text)', marginBottom: 'var(--space-3)',
  },
  title: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'var(--text-4xl)', fontWeight: 300, fontStyle: 'italic',
    color: 'var(--black)', letterSpacing: '-0.01em', marginBottom: 'var(--space-4)',
  },
  hours: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 300,
    color: 'var(--color-text-muted)', letterSpacing: '0.06em',
    display: 'flex', gap: 'var(--space-3)', justifyContent: 'center', flexWrap: 'wrap',
  },
  dot: { color: 'var(--mustard-text)' },
  tabs: {
    display: 'flex', borderBottom: 'var(--border-width) solid var(--beige)', marginBottom: 'var(--space-8)',
  },
  tab: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 500,
    letterSpacing: '0.12em', textTransform: 'uppercase',
    background: 'transparent', border: 'none',
    borderBottom: 'var(--border-width-thick) solid transparent',
    padding: 'var(--space-3) var(--space-6)', cursor: 'pointer',
    color: 'var(--color-text-muted)', transition: 'all 200ms', marginBottom: -1,
  },
  tabActive: { color: 'var(--mustard-text)', borderBottomColor: 'var(--mustard)' },
  list: { display: 'flex', flexDirection: 'column' },
  // Visually hidden, still read by screen readers and search engines
  srOnly: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clipPath: 'inset(50%)', whiteSpace: 'nowrap' },
  item: { borderBottom: 'var(--border-width) solid var(--cream-warm)' },
  itemTop: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 'var(--space-3)', width: '100%',
    background: 'none', border: 'none', padding: 'var(--space-5) 0', cursor: 'pointer', textAlign: 'left',
  },
  itemLeft: { display: 'flex', alignItems: 'center', gap: 'var(--space-3)', flex: 1 },
  itemName: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', fontWeight: 500,
    letterSpacing: '0.06em', color: 'var(--black)',
  },
  itemTag: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 500,
    letterSpacing: '0.1em', textTransform: 'uppercase',
    background: 'var(--cream-warm)', color: 'var(--color-text-muted)',
    padding: 'var(--space-1) var(--space-2)', borderRadius: 'var(--radius-pill)',
  },
  itemRight: { display: 'flex', alignItems: 'center', gap: 'var(--space-3)' },
  itemPrice: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'var(--text-lg)', fontWeight: 400, color: 'var(--mustard-text)',
  },
  itemPriceNote: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 300,
    fontStyle: 'italic', color: 'var(--color-text-muted)',
  },
  chevron: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-md)', fontWeight: 300,
    color: 'var(--mustard-text)', minWidth: 20, textAlign: 'center',
  },
  itemDesc: { paddingBottom: 'var(--space-5)' },
  descText: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', fontWeight: 300,
    lineHeight: 1.8, color: 'var(--color-text-muted)', maxWidth: 680,
  },
  descNote: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 300,
    fontStyle: 'italic', color: 'var(--color-text-muted)', marginTop: 'var(--space-2)',
  },
  bookBtn: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 500,
    letterSpacing: '0.1em', textTransform: 'uppercase',
    background: 'var(--mustard)', color: 'var(--black)',
    border: 'none', borderRadius: 'var(--radius-pill)',
    padding: 'var(--space-4) var(--space-10)', cursor: 'pointer',
  },
  phoneLine: {
    display: 'block', marginTop: 'var(--space-4)',
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 400,
    letterSpacing: '0.08em', color: 'var(--color-text-muted)', textDecoration: 'none',
  },
  // Blowout Club
  clubWrap: { background: 'var(--green-dark)', padding: 'var(--space-20) 0' },
  clubInner: { maxWidth: 1100, margin: '0 auto', padding: '0 var(--space-10)' },
  clubHeader: { textAlign: 'center', marginBottom: 'var(--space-13)' },
  clubScript: {
    fontFamily: 'var(--font-script)',
    fontSize: 'var(--text-3xl)', color: 'var(--cream)', lineHeight: 1, marginBottom: 'var(--space-1)',
  },
  clubTitle: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xl)', fontWeight: 600,
    letterSpacing: '0.18em', color: 'var(--cream)', marginBottom: 'var(--space-4)',
  },
  clubSub: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', fontWeight: 300,
    color: 'rgba(245,240,230,0.8)', lineHeight: 1.7, maxWidth: 520, margin: '0 auto',
  },
  clubGrid: {
    display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 'var(--space-4)', marginBottom: 'var(--space-12)',
  },
  clubCard: {
    background: 'rgba(245,240,230,0.06)',
    border: 'var(--border-width) solid rgba(245,240,230,0.12)',
    borderRadius: 'var(--radius-sm)', padding: 'var(--space-6)',
  },
  clubTier: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 500,
    letterSpacing: '0.16em', textTransform: 'uppercase',
    color: 'var(--green-pale)', marginBottom: 'var(--space-2)',
  },
  clubPlanName: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', fontWeight: 600,
    letterSpacing: '0.06em', textTransform: 'uppercase',
    color: 'var(--mustard-light)', marginBottom: 'var(--space-4)',
  },
  clubPerks: { listStyle: 'none', marginBottom: 'var(--space-4)' },
  clubPerk: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', fontWeight: 300,
    color: 'rgba(245,240,230,0.85)', lineHeight: 1.9,
  },
  clubPricing: { display: 'flex', alignItems: 'baseline', gap: 'var(--space-3)', marginBottom: 'var(--space-1)' },
  clubPrice: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'var(--text-2xl)', fontWeight: 400, color: 'var(--cream)',
  },
  clubSaving: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 500,
    letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--mustard-light)',
  },
  clubValue: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 300,
    fontStyle: 'italic', color: 'rgba(245,240,230,0.7)',
  },
  clubRules: {
    borderTop: 'var(--border-width) solid rgba(245,240,230,0.12)', paddingTop: 'var(--space-9)', marginBottom: 'var(--space-2)',
  },
  clubRulesTitle: {
    fontFamily: 'var(--font-script)',
    fontSize: 'var(--text-2xl)', color: 'var(--cream)', marginBottom: 'var(--space-5)',
  },
  clubRuleGrid: {
    display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)',
  },
  clubRule: { display: 'flex', gap: 'var(--space-3)', alignItems: 'flex-start' },
  clubRuleIcon: { fontSize: 'var(--text-base)', flexShrink: 0, marginTop: 1 },
  clubRuleText: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', fontWeight: 300,
    color: 'rgba(245,240,230,0.8)', lineHeight: 1.7,
  },
  clubJoinBtn: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 500,
    letterSpacing: '0.1em', textTransform: 'uppercase',
    background: 'var(--mustard-light)', color: 'var(--green-dark)',
    border: 'none', borderRadius: 'var(--radius-pill)',
    padding: 'var(--space-3) var(--space-9)', cursor: 'pointer',
    textDecoration: 'none', display: 'inline-block',
  },
};

Object.assign(window, { Services });
