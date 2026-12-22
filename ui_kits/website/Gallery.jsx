// Gallery.jsx: Scarlett Rivera Hair
//
// TO ADD A PHOTO
//   1. Put it in  assets/gallery/  (JPG or WebP, about 1600px on the long side).
//   2. Add one line below with the file name and a short description of the hairstyle.
// That is all. The page repeats a pattern of one big photo beside two small ones, then a row of photos,
// with the big one swapping sides. Nothing is cropped and every row ends level.
// The order of this list decides the order on the page. The first photo is big.

const GALLERY_PHOTOS = [
  { file: 'soft-waves-golden-brown-back.jpg',
    alt: "Golden brown shoulder-length hair in soft waves, seen from behind" },
  { file: 'long-layers-dark-brown-side.jpg',
    alt: "Side view of long dark brown hair with face-framing layers" },
  { file: 'long-layers-dark-brown-back.jpg',
    alt: "Back view of long, smooth dark brown hair with layered ends" },
  { file: 'textured-bob-highlights-back.jpg',
    alt: "Back view of a textured bob with fine highlights" },
  { file: 'textured-bob-highlights-side.jpg',
    alt: "Side view of a textured, chin-to-shoulder bob with soft waves" },
  { file: 'blonde-waves-front.jpg',
    alt: "Shoulder-length blonde hair in soft waves, seen from the front" },
  { file: 'blonde-waves-back.jpg',
    alt: "Shoulder-length blonde hair in loose waves, seen from behind" },
  { file: 'bouncy-blowout-brown-back.jpg',
    alt: "Long brown hair with a bouncy, curled-under blowout, seen from behind" },
  { file: 'waves-caramel-highlights-back.jpg',
    alt: "Dark hair with caramel highlights in loose waves, seen from behind" },
  { file: 'curtain-fringe-layers-side.jpg',
    alt: "Medium brown layered cut with a soft fringe and flipped ends" },
  { file: 'layered-blonde-highlights-back.jpg',
    alt: "Highlighted blonde layered cut with flipped ends, seen from behind" },
  { file: 'feathered-layers-golden-side.jpg',
    alt: "Side view of golden blonde feathered layers" },
  { file: 'long-blonde-layers-front.jpg',
    alt: "Long bright blonde hair with face-framing layers" },
  { file: 'half-up-waves-babys-breath.jpg',
    alt: "Long blonde waves styled half-up with a twisted crown, finished with baby's breath and pearl pins, seen from behind" },
  { file: 'sleek-twisted-low-bun.jpg',
    alt: "Back view of a sleek, twisted low bun with one loose curl by the ear" },
  { file: 'half-up-twist-loose-curls-back.jpg',
    alt: "Blonde hair in loose curls with a twisted half-up section, seen from behind" },
  { file: 'low-chignon-pearl-pins.jpg',
    alt: "Side view of a low chignon decorated with pearl pins and soft face-framing strands" },
  { file: 'messy-high-updo-face-framing.jpg',
    alt: "Side view of a high, textured updo with face-framing pieces and highlights" },
  { file: 'pin-curls-flat-iron.jpg',
    alt: "Stylist shaping curls with a flat iron on a client whose hair is sectioned with clips" },
  { file: 'high-curled-updo-side.jpg',
    alt: "Side view of a high, voluminous curled updo" },
  { file: 'textured-french-twist-bun.jpg',
    alt: "Back view of a textured, twisted updo with a bun on top and soft pieces left down, on highlighted hair" },
  { file: 'bridal-prep-laughing-bw.jpg',
    alt: "Black and white photo of the stylist and a client laughing together while she curls the client's hair" },
  { file: 'pin-curls-set-back-view.jpg',
    alt: "Client seen from behind with pinned curls set, the stylist working in the background" },
  { file: 'bridal-half-up-twist-pinning.jpg',
    alt: "Stylist pinning a client's half-up twist with soft curls during an appointment" },
];

// Splits the photos into groups: a "feature" (one big, two stacked small) or a plain row.
// It never leaves a single photo alone at the end.
function layoutGallery(total, perRow) {
  const groups = [];
  let next = 0, feature = true, flip = false;
  while (next < total) {
    const left = total - next;
    let size = feature ? 3 : perRow;
    let big = feature && left >= 3 && left !== 4;
    if (!big) size = left === 4 ? 2 : Math.min(perRow, left);
    if (!big && left - size === 1) size = size === 2 ? 3 : size - 1;
    groups.push({ big, flip: big && flip, items: Array.from({ length: size }, (_, i) => next + i) });
    if (big) flip = !flip;
    feature = !feature;
    next += size;
  }
  return groups;
}

// Width of the small stack beside a big photo, so both sides are exactly the same height.
// Shapes are height divided by width.
function stackWidth(big, a, b, gap) {
  const sum = a + b + big;
  return 'calc((100% - ' + gap + ') * ' + (big / sum).toFixed(5) + ' - ' + gap + ' * ' + (1 / sum).toFixed(5) + ')';
}

function Gallery() {
  const isM = window.useIsMobile();
  // The website build supplies photo shapes up front (window.GALLERY_SHAPES); otherwise they are read as photos load.
  const [shapes, setShapes] = React.useState(window.GALLERY_SHAPES || {});
  const measure = (file, img) => {
    if (img && img.naturalWidth && !shapes[file]) {
      const h = img.naturalHeight / img.naturalWidth;
      setShapes(s => (s[file] ? s : { ...s, [file]: h }));
    }
  };
  const gap = isM ? 'var(--space-3)' : 'var(--space-4)';
  const groups = layoutGallery(GALLERY_PHOTOS.length, isM ? 2 : 3);
  const shape = i => shapes[GALLERY_PHOTOS[i].file] || 1.35;
  const photo = (i, style) => {
    const p = GALLERY_PHOTOS[i];
    return (
      <img key={p.file} src={(window.ASSET_BASE || '../../assets/') + 'gallery/' + p.file} alt={p.alt}
        loading={i < 3 ? 'eager' : 'lazy'} ref={el => measure(p.file, el)} onLoad={e => measure(p.file, e.target)}
        style={{ ...galStyles.photo, aspectRatio: '1 / ' + shape(i).toFixed(4), ...style }} />
    );
  };

  return (
    <div style={{ ...galStyles.page, ...(isM ? { padding: 'var(--space-13) 0 0' } : {}) }}>
      <div style={{ ...galStyles.inner, ...(isM ? { padding: '0 var(--space-5)' } : {}) }}>
        <div style={galStyles.header}>
          <p style={galStyles.eyebrow}>The Work</p>
          <h1 style={{ ...galStyles.title, ...(isM ? { fontSize: 'var(--text-2xl)' } : {}) }}>Gallery</h1>
          <p style={galStyles.sub}>
            A look at cuts, color finishes, extensions, and bridal styling from the chair.
          </p>
        </div>

        <div className="gal-collage" style={{ ...galStyles.collage, gap }}>
          {groups.map((g, n) => {
            if (!g.big) {
              return (
                <div key={n} style={{ ...galStyles.row, gap }}>
                  {g.items.map(i => photo(i, { flex: (1 / shape(i)).toFixed(4) + ' 1 0', width: 0 }))}
                </div>
              );
            }
            const [first, a, b] = g.items;
            return (
              <div key={n} style={{ ...galStyles.row, gap, flexDirection: g.flip ? 'row-reverse' : 'row' }}>
                {photo(first, { flex: '1 1 0', width: 0 })}
                <div style={{ ...galStyles.stack, gap, flex: '0 0 ' + stackWidth(shape(first), shape(a), shape(b), gap) }}>
                  {photo(a)}
                  {photo(b)}
                </div>
              </div>
            );
          })}
        </div>

        <div style={galStyles.foot}>
          <p style={galStyles.footNote}>
            New work goes up on Instagram first.
          </p>
          <div style={galStyles.footActions}>
            <a href="https://instagram.com/scarlettriverahair" target="_blank" rel="noopener" style={galStyles.footCta}>
              @scarlettriverahair
            </a>
            <a href="https://nurootssalonanddayspa.com/book-online/" target="_blank" rel="noopener" style={galStyles.footGhost}>
              Book an Appointment →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

const galStyles = {
  page: { background: 'var(--cream)', padding: 'var(--space-20) 0 0' },
  inner: { maxWidth: 1100, margin: '0 auto', padding: '0 var(--space-10)' },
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
  sub: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', fontWeight: 300,
    lineHeight: 1.8, color: 'var(--color-text-muted)', maxWidth: 520, margin: '0 auto',
  },
  collage: { display: 'flex', flexDirection: 'column' },
  row: { display: 'flex', alignItems: 'flex-start' },
  stack: { display: 'flex', flexDirection: 'column', minWidth: 0 },
  photo: { display: 'block', width: '100%', objectFit: 'cover', background: 'var(--cream-warm)' },
  empty: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', fontWeight: 300,
    lineHeight: 1.8, color: 'var(--color-text-body)', textAlign: 'center', padding: 'var(--space-6) 0 var(--space-2)',
  },
  foot: {
    borderTop: 'var(--border-width) solid var(--line-soft)',
    marginTop: 'var(--space-9)', padding: 'var(--space-10) 0 var(--space-18)', textAlign: 'center',
  },
  footNote: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', fontWeight: 300,
    color: 'var(--color-text-muted)', letterSpacing: '0.04em', marginBottom: 'var(--space-5)',
  },
  footActions: { display: 'flex', gap: 'var(--space-4)', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' },
  footCta: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 500,
    letterSpacing: '0.1em', textTransform: 'uppercase',
    background: 'var(--mustard)', color: 'var(--black)',
    padding: 'var(--space-4) var(--space-8)', borderRadius: 'var(--radius-pill)', textDecoration: 'none',
  },
  footGhost: {
    fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', fontWeight: 500,
    letterSpacing: '0.1em', textTransform: 'uppercase',
    color: 'var(--black)', border: 'var(--border-width) solid var(--beige)',
    padding: 'var(--space-3) var(--space-7)', borderRadius: 'var(--radius-pill)', textDecoration: 'none',
  },
};

Object.assign(window, { Gallery });
