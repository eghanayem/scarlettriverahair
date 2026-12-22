// Builds the real website into  site/  from ui_kits/website/.
//   node build-site.js                          preview build (no domain yet; search engines are told not to index it)
//   node build-site.js https://her-domain.com   launch build (adds canonical links, sitemap.xml and robots.txt)
const fs=require('fs'),path=require('path'),vm=require('vm'),babel=require('@babel/core');
const root=path.join(__dirname,'..'),src=path.join(root,'ui_kits/website'),out=path.join(root,'site');
const domain=(process.argv[2]||'').replace(/\/+$/,'');
if(domain&&!/^https:\/\/[^/]+$/.test(domain)) throw new Error('Give the domain as https://example.com');
const BASE=domain?'/':''; // launch pages use root addresses so they work from any path
const addr=p=>domain?'/'+(p.file==='index.html'?'':p.file.replace('.html','')):p.file; // Cloudflare Pages serves /services, not /services.html
const PLACE='Wheaton, IL';
const PAGES={
  about:{file:'index.html',title:`Scarlett Rivera Hair | Haircuts & Bridal Hair in ${PLACE}`,desc:`Precision cuts, blowouts, bridal hair and Bellami hair extensions by Scarlett Rivera at Nu Roots Salon & Day Spa in ${PLACE}. Book online.`},
  services:{file:'services.html',title:`Haircuts, Blowouts, Keratin & Extensions in ${PLACE} | Scarlett Rivera Hair`,desc:`Prices for haircuts, blowouts, keratin, gloss treatments, extensions and The Blowout Club with Scarlett Rivera in ${PLACE}.`},
  gallery:{file:'gallery.html',title:'Hair Gallery: Updos, Curls & Bridal Styles | Scarlett Rivera Hair',desc:`Photos of updos, half-up styles, curls and bridal hair by Scarlett Rivera, hair stylist in ${PLACE}.`},
  bridal:{file:'bridal.html',title:`Bridal Hair in ${PLACE} & Chicago Suburbs | Scarlett Rivera Hair`,desc:'Wedding day hair, bridal previews and bridal party styling in Wheaton and the Chicago suburbs. See prices and booking details.'},
};
const business={'@context':'https://schema.org','@type':'HairSalon',name:'Scarlett Rivera Hair',legalName:'Scarlett Rivera Hair LLC',
  description:'Hair stylist, bridal artist and Bellami-certified hair extensionist.',email:'scarlettriverahair@gmail.com',
  founder:{'@type':'Person',name:'Scarlett Rivera'},
  address:{'@type':'PostalAddress',addressLocality:'Wheaton',addressRegion:'IL',addressCountry:'US'},areaServed:'Chicago suburbs',
  sameAs:['https://www.instagram.com/scarlettriverahair/','https://www.tiktok.com/@scarlettriverahair','https://www.facebook.com/p/Scarlett-Rivera-Hair-61577646897809/','https://www.linkedin.com/in/scarlett-rivera-05a650101']};
// Width and height of a JPEG or WebP, read from the file itself
function shape(f){const b=fs.readFileSync(f);
  if(b[0]===0xff&&b[1]===0xd8){let i=2,flip=false;while(i<b.length){const m=b[i+1],l=b.readUInt16BE(i+2);
      if(m===0xe1&&b.toString('latin1',i+4,i+8)==='Exif'){const t=i+10,le=b.toString('latin1',t,t+2)==='II',r16=o=>le?b.readUInt16LE(o):b.readUInt16BE(o),d=t+(le?b.readUInt32LE(t+4):b.readUInt32BE(t+4));for(let k=0;k<r16(d);k++)if(r16(d+2+k*12)===0x112)flip=r16(d+10+k*12)>=5}
      if(m>=0xc0&&m<=0xcf&&![0xc4,0xc8,0xcc].includes(m)){const h=b.readUInt16BE(i+5),w=b.readUInt16BE(i+7);return flip?w/h:h/w}i+=2+l}}
  if(b.toString('latin1',8,12)==='WEBP'){const k=b.toString('latin1',12,16);
    if(k==='VP8X')return(b.readUIntLE(27,3)+1)/(b.readUIntLE(24,3)+1);if(k==='VP8 ')return(b.readUInt16LE(28)&0x3fff)/(b.readUInt16LE(26)&0x3fff);
    if(k==='VP8L'){const n=b.readUInt32LE(21);return(((n>>14)&0x3fff)+1)/((n&0x3fff)+1)}}
  throw new Error('Use a JPG or WebP photo: '+f)}
const gsrc=fs.readFileSync(path.join(src,'Gallery.jsx'),'utf8').replace(/^\s*\/\/.*$/mg,'');
const photos=[...gsrc.matchAll(/file: '([^']+)'/g)].map(m=>m[1]);
const GALLERY_SHAPES=Object.fromEntries(photos.map(f=>[f,+shape(path.join(root,'assets/gallery',f)).toFixed(4)]));
const code=['Header','Footer','About','Services','Gallery','Bridal','App'].map(n=>{
  const s=fs.readFileSync(path.join(src,n+'.jsx'),'utf8');
  const names=[...s.matchAll(/^function ([A-Z]\w+)\(/mg)].map(m=>m[1]);
  return '(function(){'+babel.transformSync(s,{presets:[[require.resolve('@babel/preset-react'),{runtime:'classic'}]],comments:false,compact:true,babelrc:false,configFile:false}).code.replace(/;?$/,';')+names.map(x=>`window.${x}=${x};`).join('')+'})();'}).join('\n');
const files=JSON.stringify(Object.fromEntries(Object.entries(PAGES).map(([k,p])=>[k,addr(p)])));
const setup=`window.PRERENDERED=true;window.ASSET_BASE='${BASE}assets/';window.BUILD_YEAR=${new Date().getFullYear()};window.GALLERY_SHAPES=${JSON.stringify(GALLERY_SHAPES)};window.pageHref=function(id){return ${files}[id]};`;
const React=require('react'),{renderToString}=require('react-dom/server');
const w={};w.window=w;Object.assign(w,{React,console});React.useLayoutEffect=React.useEffect;vm.createContext(w);vm.runInContext(setup+code,w);
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const used=new Set(['brand/share.jpg','brand/icon.png']);
const LOST={file:'404.html',title:'Page Not Found | Scarlett Rivera Hair',desc:'This page could not be found.',lost:true};
for(const[id,p]of[...Object.entries(PAGES),['404',LOST]]){
  const body=renderToString(React.createElement(w.SitePage,{page:id}));
  for(const m of body.matchAll(/src="\/?assets\/([^"]+)"/g))used.add(m[1]);
  const url=domain+addr(p);
  const head=domain&&!p.lost?`<link rel="canonical" href="${url}">\n<meta property="og:url" content="${url}">\n<meta property="og:image" content="${domain}/assets/brand/share.jpg">`:'<meta name="robots" content="noindex">';
  const ld=JSON.stringify(domain?{...business,url:domain+'/',image:domain+'/assets/brand/share.jpg'}:business);
  fs.writeFileSync(path.join(out,p.file),`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
${head}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Scarlett Rivera Hair">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="${BASE}assets/brand/icon.png">
<link rel="apple-touch-icon" href="${BASE}assets/brand/icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&amp;family=Great+Vibes&amp;family=Jost:wght@300;400;500;600&amp;display=swap">
<link rel="stylesheet" href="${BASE}site.css">
<script>document.documentElement.className='js';setTimeout(function(){document.documentElement.className=''},2500)</script>
<script type="application/ld+json">${ld.replace(/</g,'\\u003c')}</script>
</head>
<body>
<div id="root">${body}</div>
<script src="${BASE}react.js"></script>
<script src="${BASE}site.js"></script>
<script>ReactDOM.hydrateRoot(document.getElementById('root'),React.createElement(SitePage,{page:'${id}'}))</script>
</body>
</html>
`)}
const nm=p=>{const[pkg,...rest]=p.split('/');return fs.readFileSync(path.join(path.dirname(require.resolve(pkg+'/package.json')),...rest),'utf8')};
fs.writeFileSync(path.join(out,'react.js'),nm('react/umd/react.production.min.js')+'\n'+nm('react-dom/umd/react-dom.production.min.js'));
fs.writeFileSync(path.join(out,'site.js'),setup+code+`\nwindow.useIsMobile=(function(f){return function(b){var m=f(b);React.useLayoutEffect(function(){document.documentElement.className=''},[]);return m}})(window.useIsMobile);`);
fs.writeFileSync(path.join(out,'site.css'),fs.readFileSync(path.join(root,'tokens.css'),'utf8')+fs.readFileSync(path.join(src,'site.css'),'utf8')+'\n/* On phones, wait for the phone layout instead of flashing the desktop one */\n@media (max-width: 760px) { .js #root { visibility: hidden; } }\n');
for(const f of used){const t=path.join(out,'assets',f);fs.mkdirSync(path.dirname(t),{recursive:true});fs.copyFileSync(path.join(root,'assets',f),t)}
if(domain){const day=new Date().toISOString().slice(0,10);
  fs.writeFileSync(path.join(out,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.values(PAGES).map(p=>`<url><loc>${domain}${addr(p)}</loc><lastmod>${day}</lastmod></url>`).join('\n')}\n</urlset>\n`);
  fs.writeFileSync(path.join(out,'robots.txt'),`User-agent: *\nAllow: /\nSitemap: ${domain}/sitemap.xml\n`)}
console.log('Built site/ with',Object.keys(PAGES).length,'pages and',photos.length,'gallery photos',domain?'for '+domain:'(preview: no domain yet)');
