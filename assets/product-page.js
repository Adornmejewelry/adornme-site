// ===== PRODUCT PAGE — v44.0 (Dec 15 2026: each piece has its own page, jewelry/<id>.html) =====
// Shared by the 21 pages in jewelry/ (built by tools/build-product-pages.js). Each page carries its piece in
// <main data-product-id="…"> and has its title, description, canonical address and product details in the HTML.
// Silver + Gold Plated on every piece; 14K / 18K gold (yellow, white, rose) with Add to bag where the piece has gold prices.
// Drops per piece and metal (lab diamond in gold). Prices: live Shopify, falling back to products-data.js.
const params = new URLSearchParams(window.location.search);
const main = document.getElementById("productMain");
const productId = (main && main.dataset.productId) || params.get("id");
const product = PRODUCTS.find((p) => p.id === productId);
const COLLECTION_NAMES = { "bleeding-heart":"The Bleeding Heart Collection", "devotion":"The Devotion Collection", "for-him":"For Him", "chain":"The Adornme Chain" };

if (!product) {
  main.innerHTML = `<div class="product-missing"><h1>Piece not found</h1><p>We couldn't find the piece you were looking for.</p><a class="cta-secondary" href="trinity-collection.html">Back to the Gallery</a></div>`;
} else {
  document.title = `${product.seoTitle || product.title} | Adornme`;
  const metals = adornmeMetalsFor(product);
  const hasGold = adornmeHasGold(product);
  const isGoldMetal = (m) => !!(METALS[m] && METALS[m].gold);
  const dropsFor = (m) => adornmeDropsFor(product, m);
  const drops = product.drops || [];
  const urlMetal = params.get("metal");
  const startMetal = metals.includes(urlMetal) ? urlMetal : "plated";   // opens in Gold Plated (yellow), at its lowest price
  const sizes = product.sizes || [];
  const defaultSize = sizes.length ? (product.defaultSize || sizes[0]) : null;
  // Open on the lowest-priced Gold Plated choice. (Gallery and home cards still show the overall "From $…", the silver price.)
  const cheapest = (list, priceOf) => list.reduce((best, x) => ((priceOf(x) ?? Infinity) < (priceOf(best) ?? Infinity) ? x : best), list[0]);
  const startSize = (product.lengthPricing && sizes.length) ? cheapest(sizes, (s) => adornmeGetMetalPrice(product, startMetal, null, s)) : defaultSize;
  const state = {
    metal: startMetal,
    drop: dropsFor(startMetal).length ? cheapest(dropsFor(startMetal), (d) => adornmeGetMetalPrice(product, startMetal, d, startSize)) : null,
    size: startSize,
    goldColor: "yellow",
    initial: product.initialRequired ? "M" : "—",
    initialPicked: false,   // the page opens on the original photo (e.g. the necklace with "M") until a letter is chosen
    engraving: ""
  };
  // A link from the Gallery's client designs (or any link) can preset the drop, initial and gold color.
  const urlDrop = params.get("drop");
  if (urlDrop && dropsFor(state.metal).includes(urlDrop)) state.drop = urlDrop;
  const urlInitial = params.get("initial");
  if (product.canHaveInitial && urlInitial && /^[A-Z]$/.test(urlInitial)) { state.initial = urlInitial; state.initialPicked = true; }
  const urlGold = params.get("gold");
  if (GOLD_COLORS.some((c) => c.id === urlGold)) state.goldColor = urlGold;
  let clientDesign = (typeof adornmeClientDesign === "function") ? adornmeClientDesign(params.get("design")) : null;
  if (clientDesign && clientDesign.piece !== product.id) clientDesign = null;
  let shopifyLoaded = false;
  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  function shopifyOptions() { return adornmeShopifyOptions(product, state.metal, state.drop, state.size); }
  function currentPrice() {
    if (shopifyLoaded) {
      const live = window.AdornmeShopify.livePrice(product.id, shopifyOptions());
      if (live != null) return live;
    }
    return adornmeGetMetalPrice(product, state.metal, state.drop, state.size);
  }

  async function loadPrices() {
    try {
      if (window.AdornmeShopify && window.AdornmeShopify.getProductPricing) {
        const data = await window.AdornmeShopify.getProductPricing(product.id);
        shopifyLoaded = !!data;
      }
    } catch (e) { console.warn("[Adornme] Live pricing unavailable:", e); }
    render();
  }

  function metalButtons() {
    return metals.map((m) => `<button class="opt ${state.metal===m?"active":""}" data-action="set-metal" data-value="${m}" type="button"><span class="dot ${m}"></span>${METALS[m].short}</button>`).join("");
  }
  function goldColorButtons() {
    return GOLD_COLORS.map((c) => `<button class="opt ${state.goldColor===c.id?"active":""}" data-action="set-gold-color" data-value="${c.id}" type="button"><span class="dot" style="background:${c.dot[0]};border:1px solid ${c.dot[1]}"></span>${c.label}</button>`).join("");
  }
  function dropButtons() {
    const list = dropsFor(state.metal);
    if (list.length === 1) return `<span class="opt active static">${DROPS[list[0]].label}</span>`;
    return list.map((d) => `<button class="opt ${state.drop===d?"active":""}" data-action="set-drop" data-value="${d}" type="button">${DROPS[d].label}</button>`).join("");
  }
  // Lab diamond: a priced drop in 14K / 18K gold (on pieces with gold prices); in sterling silver, and the pink
  // lab diamond heart on stone pieces, it is quoted on the Customize page.
  function labDiamondLine() {
    const goldDiamond = hasGold && (product.goldDrops || []).includes("diamond");
    if (isGoldMetal(state.metal)) return (product.stoneHeart ? `<p class="helper">Prefer a pink lab diamond heart? <a class="lab-diamond-link" href="customize.html?piece=${product.id}&metal=${state.metal}&stone=diamond" style="text-decoration:underline;">Request a quote →</a></p>` : "");
    const what = product.stoneHeart ? "heart or drop" : "drop";
    const href = `customize.html?piece=${product.id}&metal=silver&${product.stoneHeart ? "stone" : "drop"}=diamond`;
    const goldPart = goldDiamond ? "Choose 14K or 18K gold above for a lab diamond drop, or request one in sterling silver." : `Prefer a lab diamond ${what}? Available in sterling silver or solid gold.`;
    return `<p class="helper">${goldPart} <a class="lab-diamond-link" href="${href}" style="text-decoration:underline;">Request a quote →</a></p>`;
  }
  // Gold on a pendant-only piece hides the chain length (the gold piece comes without a chain).
  const showSizes = () => true;   // pendants have no sizes (chain sold separately)
  function currentImage() {
    const photo = (product.canHaveInitial && state.initialPicked) ? adornmeInitialPhoto(product, state.initial) : null;   // the chosen letter, engraved
    if (photo) return photo;
    return (product.canHaveInitial && state.initial !== "—" && product.imageInitial !== product.image) ? product.imageInitial : product.image;
  }

  function render() {
    const sizes = (product.sizes && showSizes()) ? product.sizes : null;
    const sizeOptions = sizes ? sizes.map((s) => `<button class="opt ${state.size===s?"active":""}" data-action="set-size" data-value="${s}" type="button">${s}</button>`).join("") : "";

    let initialHtml = "";
    if (product.canHaveInitial) {
      const noInitialBtn = product.initialRequired ? "" : `<button class="opt ${state.initial==="—"?"active":""}" data-action="set-initial" data-value="—" type="button" style="font-style:italic;">No initial</button>`;
      const letterBtns = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((L) => `<button class="opt ${state.initial===L?"active":""}" data-action="set-initial" data-value="${L}" type="button" style="min-width:38px;justify-content:center;font-family:var(--serif);">${L}</button>`).join("");
      initialHtml = `<div class="control-group"><div class="label">Initial ${product.initialRequired?'<span class="label-detail">— required</span>':'<span class="label-detail">— or wear it without</span>'}</div><div class="control-options">${noInitialBtn}${letterBtns}</div></div>`;
    }
    let engravingHtml = "";
    if (product.canEngrave) {
      engravingHtml = `<div class="control-group"><div class="label">Engraving <span class="label-detail">— optional, up to 25 characters</span></div><input class="engraving-input" data-action="set-engraving" maxlength="25" placeholder="e.g. always · 12.04.23 · Maman" value="${state.engraving.replace(/"/g,"&quot;")}"><p class="helper">Hand-engraved on the back by our LA studio. Free.</p></div>`;
    }

    const price = currentPrice();
    const priceHtml = (price != null) ? `$${price.toLocaleString()}` : `<span class="price-loading">Loading price…</span>`;
    const btnLabel = (price != null) ? `Add to bag — $${price.toLocaleString()}` : `Add to bag`;
    const sizeLabel = product.category === "rings" ? "Ring Size" : (product.category === "bracelets" ? "Size" : "Length");

    main.innerHTML = `
      <section class="product-page">
        <p class="breadcrumb"><a href="index.html">Home</a><span>·</span><a href="trinity-collection.html">Gallery</a><span>·</span>${product.title}</p>
        <div class="product-layout">
          <div class="product-image-wrap"><div class="product-main-image"><img id="productMainImg" class="metal-${state.metal}${isGoldMetal(state.metal) && state.goldColor!=="yellow" ? " gc-"+state.goldColor : ""}" src="${currentImage()}" alt="${product.title}"></div></div>
          <div class="product-info">
            <div class="eyebrow">${COLLECTION_NAMES[product.collection] || ""}</div>
            <h1>${product.title}</h1>
            ${clientDesign ? `<p class="client-credit">Client design · <em>${clientDesign.name}</em> · designed by ${clientDesign.credit}</p>` : ""}
            <p class="product-lede">${product.lede}</p>
            ${adornmeChainLine(product) ? `<p class="chain-line">${adornmeChainLine(product)}</p>` : ""}
            <p class="product-price" id="productPrice">${priceHtml}</p>
            <div class="product-controls">
              <div class="control-group"><div class="label">Metal</div><div class="control-options">${metalButtons()}</div></div>
              ${isGoldMetal(state.metal) ? `<div class="control-group"><div class="label">Gold Color</div><div class="control-options">${goldColorButtons()}</div></div>` : ""}
              ${dropsFor(state.metal).length ? `<div class="control-group"><div class="label">Drop</div><div class="control-options">${dropButtons()}</div>${labDiamondLine()}</div>` : ""}
              ${sizes ? `<div class="control-group"><div class="label">${sizeLabel}</div><div class="control-options">${sizeOptions}</div></div>` : ""}
              ${initialHtml}
              ${engravingHtml}
            </div>
            <div class="product-actions">
              <button class="cta-primary" id="addToCartBtn" type="button" ${price==null?"disabled":""}>${btnLabel}</button>
              ${hasGold ? "" : `<a class="cta-secondary" href="customize.html?piece=${product.id}&metal=gold14">Want it in 14K or 18K solid gold? Request a quote →</a>`}
            </div>
            <div class="trust-strip">Designed in Newport Beach · Hand-finished in Downtown LA</div>
            <div class="product-meta"><h3>The piece</h3><p>${product.materials}</p>
              <dl class="product-meta-detail">
                <dt>Metals</dt><dd>${metals.map((m) => METALS[m].label).join(" · ")}</dd>
                ${hasGold ? `<dt>Gold colors</dt><dd>${GOLD_COLORS.map((c) => c.label).join(" · ")}</dd>` : `<dt>Solid gold</dt><dd>14K or 18K by request</dd>`}
                ${drops.length ? `<dt>Drop</dt><dd>${drops.map((d) => DROPS[d].label).join(" · ")}${hasGold && (product.goldDrops || []).includes("diamond") ? " · Lab Diamond (14K / 18K gold)" : ""}</dd>` : ""}
              </dl>
            </div>
          </div>
        </div>
      </section>
      ${related.length ? `<section class="related-section"><h2 class="related-title">You may also love</h2><div class="related-grid">${related.map((p) => `<a class="related-card" href="jewelry/${p.id}.html"><div class="related-image"><img src="${p.image}" alt="${p.title}"></div><h4>${p.title}</h4><p class="price-small">From $${adornmeGetFromPrice(p).toLocaleString()}</p></a>`).join("")}</div></section>` : ""}
    `;
    bindControls();
  }

  function bindControls() {
    document.querySelectorAll('[data-action="set-metal"]').forEach((b) => b.addEventListener("click", () => {
      state.metal = b.dataset.value;
      const list = dropsFor(state.metal);
      if (list.length && !list.includes(state.drop)) state.drop = cheapest(list, (d) => adornmeGetMetalPrice(product, state.metal, d, state.size));
      render();
    }));
    document.querySelectorAll('[data-action="set-gold-color"]').forEach((b) => b.addEventListener("click", () => { state.goldColor = b.dataset.value; render(); }));
    document.querySelectorAll('[data-action="set-drop"]').forEach((b) => b.addEventListener("click", () => { state.drop = b.dataset.value; render(); }));
    document.querySelectorAll('[data-action="set-size"]').forEach((b) => b.addEventListener("click", () => { state.size = b.dataset.value; render(); }));
    document.querySelectorAll('[data-action="set-initial"]').forEach((b) => b.addEventListener("click", () => { state.initial = b.dataset.value; state.initialPicked = true; render(); }));
    const eng = document.querySelector('[data-action="set-engraving"]');
    if (eng) eng.addEventListener("input", (e) => { state.engraving = e.target.value; });
    const addBtn = document.getElementById("addToCartBtn");
    if (addBtn) addBtn.addEventListener("click", async () => {
      const original = addBtn.textContent;
      addBtn.disabled = true; addBtn.textContent = "Preparing checkout...";
      try {
        const config = {
          productId: product.id,
          options: shopifyOptions(),
          size: (product.lengthPricing || !showSizes()) ? "" : (state.size || ""),
          goldColor: isGoldMetal(state.metal) ? GOLD_COLORS.find((c) => c.id === state.goldColor).label : "",
          initial: state.initial !== "—" ? state.initial : "",
          engraving: state.engraving || "",
          giftNote: "",
          attributes: clientDesign ? { "Client design": `${clientDesign.id} · ${clientDesign.name} · designed by ${clientDesign.credit}` } : {},
        };
        if (window.AdornmeShopify && window.AdornmeShopify.addToCart) {
          await window.AdornmeShopify.addToCart(config);
          setTimeout(() => { addBtn.textContent = original; addBtn.disabled = false; }, 3000);
        } else { alert("Checkout system is loading. Please try again in a moment."); addBtn.textContent = original; addBtn.disabled = false; }
      } catch (err) { console.error(err); alert("Sorry — something went wrong. Please email mira@adornme.ai."); addBtn.textContent = original; addBtn.disabled = false; }
    });
  }

  render();
  loadPrices();
}
