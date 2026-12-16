#!/usr/bin/env node
// Builds one page per piece: jewelry/<id>.html, from assets/products-data.js.
// Each page has its own title, description, canonical address, share tags and product details (JSON-LD) in the HTML,
// so Google indexes every piece on its own. The page itself is drawn by assets/product-page.js (same as before).
// Also rewrites the product entries of sitemap.xml.
// Run after any change to products-data.js:  node tools/build-product-pages.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const SITE = "https://www.adornme.ai";
const TODAY = new Date().toISOString().slice(0, 10);

const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, "assets/products-data.js"), "utf8") +
  "\n;Object.assign(this, { PRODUCTS, METALS, DROPS, adornmeHasGold, adornmeMetalsFor, adornmeGetFromPrice });", ctx);
const { PRODUCTS, METALS, DROPS, adornmeHasGold, adornmeMetalsFor, adornmeGetFromPrice } = ctx;

const COLLECTION_NAMES = { "bleeding-heart": "The Bleeding Heart Collection", "devotion": "The Devotion Collection", "for-him": "For Him", "chain": "The Adornme Chain" };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const abs = (p) => new URL(p, SITE + "/").href;
const pageUrl = (p) => `${SITE}/jewelry/${p.id}.html`;

function allPrices(p) {
  const out = [];
  (function walk(o) { for (const v of Object.values(o || {})) { if (typeof v === "number") out.push(v); else if (v && typeof v === "object") walk(v); } })(p.prices);
  return out;
}

function page(p) {
  const url = pageUrl(p);
  const title = `${p.seoTitle || p.title} | Adornme`;
  const metalsText = adornmeHasGold(p) ? "sterling silver, gold plated, 14K and 18K gold" : "sterling silver and gold plated";
  const desc = p.seoDescription ? `${p.seoDescription} Available in ${metalsText}.` : `${p.title} by Adornme. ${p.lede} Available in ${metalsText}. Designed in Newport Beach.`;
  const image = abs(p.image);
  const prices = allPrices(p);
  const from = adornmeGetFromPrice(p);
  const product = {
    "@context": "https://schema.org", "@type": "Product",
    name: p.seoTitle || p.title, alternateName: p.title, description: desc, sku: p.id,
    image: [image], url, brand: { "@type": "Brand", name: "Adornme" },
    material: adornmeMetalsFor(p).map((m) => METALS[m].label).join(", "),
  };
  if (prices.length) product.offers = { "@type": "AggregateOffer", priceCurrency: "USD", lowPrice: Math.min(...prices), highPrice: Math.max(...prices), offerCount: prices.length, availability: "https://schema.org/InStock", url };
  const crumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name: "Gallery", item: `${SITE}/trinity-collection.html` },
    { "@type": "ListItem", position: 3, name: p.title, item: url },
  ] };
  const ld = (o) => JSON.stringify(o).replace(/</g, "\\u003c");

  return `<!doctype html>
<html lang="en">
<head>
  <!-- Google tag (Google Analytics) -->
  <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-MJ9DS9WC"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
  </script>
  <meta charset="utf-8">
  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <link rel="canonical" href="${url}">
  <meta property="og:site_name" content="Adornme">
  <meta property="og:type" content="product">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:alt" content="${esc(p.title)}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="stylesheet" href="assets/home-gallery-v24.css">
  <link rel="stylesheet" href="assets/product-page.css">
  <script type="application/ld+json">${ld(product)}</script>
  <script type="application/ld+json">${ld(crumbs)}</script>
</head>
<body>
  <nav class="nav" aria-label="Primary navigation">
    <div class="nav-left"><a href="trinity-collection.html">Gallery</a><a href="customize.html">Customize</a></div>
    <a class="logo" href="index.html" aria-label="Adornme home"><strong>ADORNME</strong><span>A love story you can wear</span></a>
    <div class="nav-right"><a href="our-story.html">Story</a><a href="for-him.html">For Him</a></div>
  </nav>

  <main id="productMain" data-product-id="${esc(p.id)}">
    <section class="product-page">
      <p class="breadcrumb"><a href="index.html">Home</a><span>·</span><a href="trinity-collection.html">Gallery</a><span>·</span>${esc(p.title)}</p>
      <div class="product-layout">
        <div class="product-image-wrap"><div class="product-main-image"><img src="${esc(p.image)}" alt="${esc(p.title)}"></div></div>
        <div class="product-info">
          <div class="eyebrow">${esc(COLLECTION_NAMES[p.collection] || "")}</div>
          <h1>${esc(p.title)}</h1>
          <p class="product-lede">${esc(p.lede || "")}</p>
          ${from != null ? `<p class="product-price">From $${from.toLocaleString("en-US")}</p>` : ""}
          <div class="product-meta"><h3>The piece</h3><p>${esc(p.materials || "")}</p>
            <dl class="product-meta-detail"><dt>Metals</dt><dd>${adornmeMetalsFor(p).map((m) => esc(METALS[m].label)).join(" · ")}</dd>${(p.drops || []).length ? `<dt>Drop</dt><dd>${p.drops.map((d) => esc(DROPS[d].label)).join(" · ")}</dd>` : ""}</dl>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="footer-grid">
      <div><div class="footer-mark"><img src="assets/adornme-symbol-mark-adornme.png" alt="Adornme flower-heart symbol"></div><div class="footer-logo">ADORNME</div><p class="footer-tag">A love story you can wear</p></div>
      <div><h3>Shop</h3><a href="trinity-collection.html">Gallery</a><a href="for-him.html">For Him</a><a href="customize.html">Customize</a></div>
      <div><h3>Brand</h3><a href="our-story.html">Our Story</a><a href="journal.html">Journal</a><a href="earn.html">Earn with Adornme</a></div>
      <div><h3>Care</h3><p><a href="mailto:hello@adornme.ai" style="color:inherit;text-decoration:none;">hello@adornme.ai</a></p><a href="shipping.html">Shipping</a><a href="materials.html">Sizing</a></div>
    </div>
    <div class="legal"><span>© 2026 Adornme · Dr. Mira "Mehraein" Mokhberi, Founder</span><span>Designed in Newport Beach · Made in Downtown Los Angeles</span></div>
  </footer>

  <script src="assets/products-data.js"></script>
  <script src="assets/client-designs.js"></script>
  <script src="assets/shopify-checkout.js"></script>
  <script src="assets/product-page.js"></script>
  <script src="assets/mobile-menu.js"></script>
</body>
</html>
`;
}

fs.mkdirSync(path.join(ROOT, "jewelry"), { recursive: true });
for (const p of PRODUCTS) fs.writeFileSync(path.join(ROOT, "jewelry", `${p.id}.html`), page(p));

// sitemap.xml: keep the other pages, replace the product entries with one per piece page.
const smPath = path.join(ROOT, "sitemap.xml");
const lines = fs.readFileSync(smPath, "utf8").split("\n").filter((l) => !/product\.html\?id=|\/jewelry\//.test(l));
const close = lines.findIndex((l) => l.includes("</urlset>"));
lines.splice(close, 0, ...PRODUCTS.map((p) => `  <url><loc>${pageUrl(p)}</loc><lastmod>${TODAY}</lastmod></url>`));
fs.writeFileSync(smPath, lines.join("\n"));

console.log(`Built ${PRODUCTS.length} pages in jewelry/ and updated sitemap.xml`);
