const IMG = {
  "hero-driveway.jpg": "https://raw.githubusercontent.com/survivaltek2-ux/horrego-pw-demo/main/img/hero-driveway.jpg",
  "work-house.jpg": "https://raw.githubusercontent.com/survivaltek2-ux/horrego-pw-demo/main/img/work-house.jpg",
  "work-patio.jpg": "https://raw.githubusercontent.com/survivaltek2-ux/horrego-pw-demo/main/img/work-patio.jpg"
};

const META = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Horrego Pressure Washing",
  "telephone": "+18458201463",
  "address": {"@type": "PostalAddress", "streetAddress": "12 Candlewood Dr", "addressLocality": "Goshen", "addressRegion": "NY", "postalCode": "10924", "addressCountry": "US"},
  "geo": {"@type": "GeoCoordinates", "latitude": 41.3980187, "longitude": -74.2753211},
  "url": "https://horrego-pw-demo.richard8336.workers.dev/",
  "image": "https://horrego-pw-demo.richard8336.workers.dev/img/hero-driveway.jpg",
  "foundingDate": "2021",
  "areaServed": "Orange County, New York"
});

const FAV = "data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 32 32%27%3E%3Crect width=%2732%27 height=%2732%27 fill=%27%232e5b43%27/%3E%3Ctext x=%2716%27 y=%2724%27 font-family=%27Georgia,serif%27 font-style=%27italic%27 font-size=%2719%27 fill=%27%23f6f2ea%27 text-anchor=%27middle%27%3EH%3C/text%3E%3C/svg%3E";

const CSS = [
":root{--paper:#f6f2ea;--ink:#20241c;--line:rgba(32,36,28,.16);--acc:#2e5b43;--dim:#5a5f54;--serif:'Fraunces',Georgia,serif;--sans:'Inter',-apple-system,'Segoe UI',Arial,sans-serif}",
"*{box-sizing:border-box;margin:0;padding:0}",
"html{scroll-behavior:smooth}",
"body{background:var(--paper);color:var(--ink);font:16px/1.65 var(--sans);-webkit-font-smoothing:antialiased}",
"::selection{background:var(--acc);color:var(--paper)}",
"img{max-width:100%}",
"a{color:inherit}",
".topbar{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:13px 20px;border-bottom:1px solid var(--line);font-size:12px;letter-spacing:.14em;text-transform:uppercase}",
".topbar .brand{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
".topbar a{white-space:nowrap;text-decoration:none;font-weight:600;letter-spacing:.06em}",
".wrap{max-width:1080px;margin:0 auto;padding:0 20px}",
".mast{padding:54px 0 36px;border-bottom:3px solid var(--ink)}",
".kick{font-size:11.5px;letter-spacing:.3em;text-transform:uppercase;color:var(--acc);font-weight:600}",
".mast h1{font-family:var(--serif);font-style:italic;font-weight:600;font-size:clamp(62px,13vw,148px);line-height:.95;margin:16px 0 8px;letter-spacing:-.01em}",
".sub{font-size:clamp(14px,2.6vw,21px);letter-spacing:.42em;text-transform:uppercase;font-weight:600}",
".tag{margin-top:20px;max-width:580px;color:var(--dim);font-size:17px}",
".hero{position:relative}",
".hero img{display:block;width:100%;height:min(64vh,540px);object-fit:cover}",
".hero .cap{position:absolute;left:16px;bottom:16px;background:var(--paper);border:1px solid var(--ink);padding:8px 14px;font-size:13px;border-radius:4px}",
"section{padding:62px 0;border-bottom:1px solid var(--line)}",
".slab{display:flex;align-items:baseline;gap:14px;margin-bottom:28px}",
".num{font-family:var(--serif);font-style:italic;color:var(--acc);font-size:20px;flex:none}",
".slab h2{font-family:var(--serif);font-weight:600;font-size:clamp(30px,5vw,44px);line-height:1.05}",
".work{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}",
".work figure{border:1px solid var(--line);background:#fffdf8}",
".work img{width:100%;height:240px;object-fit:cover;display:block}",
".work figcaption{padding:12px 14px;border-top:1px solid var(--line);font-size:13.5px}",
".work .n{color:var(--acc);font-weight:600;letter-spacing:.08em}",
".work figc div{font-size:12.5px;color:var(--dim);margin-top:2px}",
".svc{display:grid;grid-template-columns:repeat(3,1fr);border:1px solid var(--line);background:#fffdf8}",
".card{padding:22px 20px;border-top:1px solid var(--line);border-left:1px solid var(--line)}",
".card:nth-child(3n+1){border-left:none}",
".card:nth-child(-n+3){border-top:none}",
".card svg{width:26px;height:26px;stroke:var(--acc);fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}",
".card h3{font-family:var(--serif);font-size:19px;font-weight:600;margin:10px 0 4px}",
".card p{font-size:14px;color:var(--dim)}",
".drop{max-width:760px;font-size:17.5px}",
".drop::first-letter{font-family:var(--serif);font-style:italic;font-weight:600;font-size:52px;float:left;line-height:.8;padding:5px 10px 0 0;color:var(--acc)}",
".areas{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}",
".areas span{border:1px solid var(--line);padding:6px 12px;font-size:13px;border-radius:4px;background:#fffdf8}",
".areas-note{margin-top:14px;color:var(--dim);font-size:15px}",
".cta{display:grid;grid-template-columns:1fr 1fr;gap:18px}",
".box{border:1px solid var(--ink);padding:26px;background:#fffdf8}",
".box .lab{font-size:11px;letter-spacing:.28em;text-transform:uppercase;color:var(--acc);font-weight:600}",
".box .big{font-family:var(--serif);font-size:clamp(26px,4.4vw,36px);font-weight:600;margin:10px 0 4px}",
".box p{color:var(--dim);font-size:14.5px;margin-bottom:18px}",
".btn{display:inline-block;background:var(--ink);color:var(--paper);padding:12px 22px;border-radius:4px;text-decoration:none;font-weight:600;letter-spacing:.04em}",
".btn.acc{background:var(--acc)}",
".btn:hover{opacity:.88}",
"footer{padding:42px 0 96px;font-size:13.5px;color:var(--dim)}",
"footer .biz{color:var(--ink);font-weight:600}",
"footer .maps{color:var(--acc);text-decoration:none;font-weight:600}",
".fine{margin-top:14px;line-height:1.6;font-size:12.5px}",
".callbar{position:fixed;left:0;right:0;bottom:0;background:var(--ink);display:flex;z-index:9}",
".callbar a{flex:1;text-align:center;color:var(--paper);padding:15px 8px;text-decoration:none;font-weight:600;letter-spacing:.06em;font-size:14px}",
".callbar .t{background:var(--acc)}",
"@media(min-width:721px){.callbar{display:none}footer{padding-bottom:42px}}",
"@media(max-width:760px){.work{grid-template-columns:1fr}.svc{grid-template-columns:1fr 1fr}.card:nth-child(3n+1){border-left:1px solid var(--line)}.card:nth-child(2n+1){border-left:none}.card:nth-child(-n+3){border-top:1px solid var(--line)}.card:nth-child(-n+2){border-top:none}.cta{grid-template-columns:1fr}}",
"@media(max-width:440px){.svc{grid-template-columns:1fr}.topbar .brand{display:none}}",
"@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}"
].join(String.fromCharCode(10));

const L = [
"<!doctype html>",
"<html lang='en'>",
"<head>",
"<meta charset='utf-8'>",
"<meta name='viewport' content='width=device-width, initial-scale=1'>",
"<title>Horrego Pressure Washing | Goshen, NY</title>",
"<meta name='description' content='Horrego Pressure Washing: house washing, roofs, driveways, decks and gutters for homes across Goshen and Orange County, NY. Free quotes by phone or text.'>",
"<link rel='icon' href='" + FAV + "'>",
"<link rel='preconnect' href='https://fonts.googleapis.com'>",
"<link rel='preconnect' href='https://fonts.gstatic.com' crossorigin>",
"<link href='https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,600&amp;family=Inter:wght@400;500;600&amp;display=swap' rel='stylesheet'>",
"<meta property='og:title' content='Horrego Pressure Washing | Goshen, NY'>",
"<meta property='og:description' content='House washing, roofs, driveways, decks and gutters for homes across Goshen and Orange County, NY. Free quotes by phone or text.'>",
"<meta property='og:type' content='website'>",
"<meta property='og:url' content='https://horrego-pw-demo.richard8336.workers.dev/'>",
"<meta property='og:image' content='https://horrego-pw-demo.richard8336.workers.dev/img/hero-driveway.jpg'>",
"<script type='application/ld+json'>" + META + "</scr" + "ipt>",
"<style>" + CSS + "</style>",
"</head>",
"<body>",
"<div class='topbar'><span class='brand'>Horrego Pressure Washing &middot; Goshen, NY</span><a href='tel:+18458201463'>(845) 820-1463</a></div>",
"<div class='wrap'><header class='mast'>",
"<div class='kick'>Family-run &middot; Serving Orange County since 2021</div>",
"<h1>Horrego</h1>",
"<div class='sub'>Pressure Washing</div>",
"<p class='tag'>House washing, roofs, driveways, decks and gutters for homes across Goshen and the rest of Orange County. Call or text for a free quote.</p>",
"</header></div>",
"<div class='hero'><img src='/img/hero-driveway.jpg' alt='Pressure washing a brick driveway, the clean half bright beside the untouched half' width='1280' height='960'><div class='cap'>Free quotes &middot; call or text (845) 820-1463</div></div>",
"<div class='wrap'><section id='work'>",
"<div class='slab'><span class='num'>01</span><h2>The work</h2></div>",
"<div class='work'>",
"<figure><img src='/img/work-house.jpg' alt='A clean two-story home with fresh siding' width='1100' height='731' loading='lazy'><figcaption><span class='n'>01</span> House &amp; siding<div>Vinyl, stucco and brick washed the gentle way</div></figcaption></figure>",
"<figure><img src='/img/work-patio.jpg' alt='A brick patio with a wooden table and chairs' width='1100' height='733' loading='lazy'><figcaption><span class='n'>02</span> Decks &amp; patios<div>Weathered wood and pavers brought back to life</div></figcaption></figure>",
"<figure><img src='/img/hero-driveway.jpg' alt='A driveway half washed, half still dirty' width='1280' height='960' loading='lazy'><figcaption><span class='n'>03</span> Driveways &amp; walkways<div>Oil spots, moss and years of grime, gone</div></figcaption></figure>",
"</div>",
"</section>",
"<section id='services'>",
"<div class='slab'><span class='num'>02</span><h2>What we clean</h2></div>",
"<div class='svc'>",
"<div class='card'><svg viewBox='0 0 24 24'><path d='M3 11 12 4l9 7'/><path d='M5 10v9h14v-9'/><path d='M9 19v-5h6v5'/></svg><h3>House washing</h3><p>Gentle soft-wash for vinyl, stucco and brick. Green film and pollen gone.</p></div>",
"<div class='card'><svg viewBox='0 0 24 24'><path d='M2 12 12 5l10 7'/><path d='M6 18c2-4 4-6 6-6s4 2 6 6'/></svg><h3>Roof cleaning</h3><p>Moss and black streaks treated the low-pressure way, shingle-safe.</p></div>",
"<div class='card'><svg viewBox='0 0 24 24'><path d='M4 19h16'/><path d='M6 19v-6m6 6V9m6 10V5'/></svg><h3>Driveways &amp; walkways</h3><p>Concrete and pavers surface-cleaned, edges detailed.</p></div>",
"<div class='card'><svg viewBox='0 0 24 24'><path d='M3 8h18M3 12h18M3 16h18'/><path d='M6 4v16M18 4v16'/></svg><h3>Decks &amp; fences</h3><p>Gray, weathered wood cleaned and prepped for stain.</p></div>",
"<div class='card'><svg viewBox='0 0 24 24'><path d='M12 3v3'/><path d='M5 21a7 7 0 0 1 14 0'/><path d='M2 6h20'/><path d='M2 6c0 3 2 5 5 5s5-2 5-5m0 0c0 3 2 5 5 5s5-2 5-5'/></svg><h3>Patios &amp; hardscape</h3><p>Stone and concrete evenly cleaned, no zebra stripes.</p></div>",
"<div class='card'><svg viewBox='0 0 24 24'><path d='M4 4h16v6a8 8 0 0 1-16 0z'/><path d='M9 4V2m6 2V2'/><path d='M10 20h4'/></svg><h3>Gutters</h3><p>Cleared and rinsed, outside and in, downspouts flowing.</p></div>",
"</div>",
"</section>",
"<section id='why'>",
"<div class='slab'><span class='num'>03</span><h2>Why it matters</h2></div>",
"<p class='drop'>Goshen seasons are rough on a house. Shade grows green film on north-facing siding, winter leaves the driveway streaked, and a deck left gray too long starts holding moisture. A proper wash once or twice a year keeps surfaces from aging before their time, keeps mildew down around the porch, and makes the whole place look cared for, whether you plan to stay a while or sell.</p>",
"<div class='areas'><span>Goshen</span><span>Middletown</span><span>Chester</span><span>Monroe</span><span>Washingtonville</span><span>Warwick</span><span>New Windsor</span><span>Florida</span><span>Slate Hill</span><span>Campbell Hall</span></div>",
"<p class='areas-note'>Based right here in Goshen. We come to you anywhere in Orange County.</p>",
"</section>",
"<section id='quote'>",
"<div class='slab'><span class='num'>04</span><h2>Get a free quote</h2></div>",
"<div class='cta'>",
"<div class='box'><div class='lab'>Fastest</div><div class='big'>(845) 820-1463</div><p>Call and tell us what needs cleaning.</p><a class='btn acc' href='tel:+18458201463'>Tap to call</a></div>",
"<div class='box'><div class='lab'>Prefer to text?</div><div class='big'>Send a photo</div><p>Text a picture of the job and get a quote back.</p><a class='btn' href='sms:+18458201463?&amp;body=Hi%2C%20I%27d%20like%20a%20free%20quote%20for%20pressure%20washing%20at%20my%20place%20in%20Goshen.'>Tap to text</a></div>",
"</div>",
"</section></div>",
"<footer><div class='wrap'>",
"<div class='biz'>Horrego LLC &middot; 12 Candlewood Dr, Goshen, NY 10924</div>",
"<a class='maps' href='https://www.google.com/maps/search/?api=1&amp;query=Horrego+Pressure+Washing%2C+12+Candlewood+Dr%2C+Goshen%2C+NY+10924%2C+USA&amp;query_place_id=ChIJAd0bWKArw4kRVYleaZLtUkU'>Open in Maps</a>",
"<p class='fine'>Sample website built as a demonstration preview, not the official Horrego Pressure Washing site. Photos on this page are illustrative examples, not photos of Horrego&rsquo;s jobs. Demo by Siebert Repair Services LLC, richard.siebert@siebertrservices.com.</p>",
"</div></footer>",
"<nav class='callbar'><a href='tel:+18458201463'>Call (845) 820-1463</a><a class='t' href='sms:+18458201463?&amp;body=Hi%2C%20I%27d%20like%20a%20free%20quote%20for%20pressure%20washing.'>Text for a quote</a></nav>",
"</body>",
"</html>"
].join(String.fromCharCode(10));

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/img/")) {
      const name = url.pathname.slice(5);
      const src = IMG[name];
      if (src) {
        const cache = caches.default;
        let res = await cache.match(request);
        if (!res) {
          const upstream = await fetch(src);
          res = new Response(upstream.body, upstream);
          res.headers.set("Cache-Control", "public, max-age=31536000, immutable");
          ctx.waitUntil(cache.put(request, res.clone()));
        }
        return res;
      }
    }
    return new Response(L, {"headers": {"content-type": "text/html;charset=utf-8"}});
  }
};
