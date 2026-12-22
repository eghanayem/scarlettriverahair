# Gallery photos

To add one: put a JPG or WebP here (about 1600px on the long side, under 300 KB), then add a line to the list at the top of
`ui_kits/website/Gallery.jsx`:

    { file: 'my-photo.jpg', alt: 'Low bun with soft curls around the face' },

Then rebuild the site (`tools/build-site.js`). Placement, sizing and level column bottoms are automatic. Get the client's
permission first.
