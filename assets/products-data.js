// ============================================================
// ADORNME — Central product data (v44.6, Nov 16 2026: Stone Pendant 14K $650 / 18K $950, Stone Hook $950 / $1,190, Stone Stud $895 / $1,090; v44.5: Stone Stud 14K $795 / 18K $995, Stone Pendant $550 / $850, Stone Hook $690 / $950; v44.4: Stone Chain Earrings 14K $950 / 18K $1,350; v44.3: Open Heart $345 / $365; v44.2: 14K chain $400 / $450 / $550, 18K $575 / $625 / $795; Engravable Studs plated $335; Classic Chain Earrings $345 / $365; v44.1: chain silver $20 / $25 / $30, gold plated $30 / $35 / $40; v44.0: Mira's new silver / gold plated prices on 17 pieces; v43.9: gold Pearl Bracelet / Necklace repriced (polishing $100 / $200; 14K × 1.6, 18K × 1.5); v43.8: Open Heart shows each chosen letter; v43.7: pieces open in Gold Plated; no engraving box on the Pearl Bracelet / Necklace (initial only); v43.6: every pendant sold without a chain (chain-length choice removed; crosses moved to Pendants); v43.5: 14K / 18K on every piece (Stone Ring, Stone Stud / Hook Earrings, both men's pieces added); v43.4 Nov 16: 14K / 18K on the Engravable, Classic and Stone Chain Earrings; v43.3 Nov 16: engraved-initial photos A–Z + blank for 5 engravable pieces; v43.2 Nov 16: Stone Ring $175/$205, Engravable Chain Earrings $265/$295, Classic Chain Earrings $305/$335 (2x on estimated weights); v43.1 Nov 16: silver / gold plated below 2x cost raised to 2x (nothing lowered); v43.0 Nov 16: 14K / 18K solid gold priced + Add to bag on 12 pieces and the chain, lab diamond drop in gold; v42.3 Nov 16: Pearl Bracelet $395/$415, Pearl Necklace $595/$615; v42.2 Nov 11: one price per metal, synthetic = pearl; Engravable Necklace $215/$235, Engravable Pendant $195/$215; v42.1 Nov 9: Open Heart raised; v42.0 Nov 8: new price list, new Pearl Necklace)
// Sterling Silver + 18K Gold Plated on every piece. 14K / 18K solid gold (yellow, white or rose) with a price and
// Add to bag on the pieces that have `prices.gold14` / `prices.gold18`; in gold the drop can also be a lab diamond.
// Pieces without gold prices, a lab diamond in sterling silver, and the pink lab diamond heart stay "Request a quote" (Customize).
// Shopify is the source of truth for prices; the prices below are the
// fallback and MUST match the Shopify import file (Adornme_Shopify_Import_v42_full.csv).
// ============================================================

// ---- Metals ----
// `shopify` = the exact Option1 ("Metal") value in Shopify.
const METALS = {
  silver: { label: "Sterling Silver",  short: "Silver",      shopify: "Sterling Silver", dot: ["#C9CDCF", "#999999"] },
  plated: { label: "18K Gold Plated",  short: "Gold Plated", shopify: "Gold Plated",     dot: ["#E2BA62", "#B08A2E"] },
  gold14: { label: "14K Solid Gold",   short: "14K Gold",    shopify: "14K Gold", gold: true, dot: ["#E9C66B", "#B98C24"] },
  gold18: { label: "18K Solid Gold",   short: "18K Gold",    shopify: "18K Gold", gold: true, dot: ["#E8B84B", "#A87A18"] },
};
const SHOP_METALS = ["silver", "plated"];                        // every piece; "From $" prices come from these
const GOLD_METALS = ["gold14", "gold18"];                        // pieces with gold prices (see adornmeMetalsFor)
const CUSTOMIZE_METALS = ["silver", "plated", "gold14", "gold18"]; // gold without a price = request a quote
const METAL_LABELS = Object.fromEntries(Object.entries(METALS).map(([k, v]) => [k, v.label]));

// ---- Drops ----
// `shopify` = the exact Option2 ("Drop") value in Shopify.
const DROPS = {
  synthetic: { label: "Synthetic Stone",  shopify: "Synthetic Stone" },
  pearl:     { label: "Freshwater Pearl", shopify: "Freshwater Pearl" },
  diamond:   { label: "Lab Diamond",      shopify: "Lab Diamond" },   // priced in 14K / 18K gold; quote in sterling silver
};
const GOLD_QUOTE_DROPS = ["pearl", "diamond"];               // drop choices for a 14K / 18K quote (pieces without gold prices)
const HEART_STONES = {                                       // Stone pieces
  synthetic: "Synthetic Pink Heart",
  diamond:   "Pink Lab Diamond Heart",                       // quote only (silver or solid gold)
};
const GOLD_COLORS = [
  { id: "yellow", label: "Yellow Gold", dot: ["#E9C66B", "#B98C24"] },
  { id: "white",  label: "White Gold",  dot: ["#E8E9EB", "#AABBBB"] },
  { id: "rose",   label: "Rose Gold",   dot: ["#E7B7A3", "#C98A72"] },
];
const QUOTE_EMAIL = "mira@adornme.ai";

const NECKLACE_LENGTHS = ["16″", "18″", "24″"];
const RING_SIZES = ["4", "4.5", "5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9"];
const GOLD_NOTE = "14K and 18K solid gold available by request.";
const GOLD_PENDANT_NOTE = "In 14K and 18K gold this piece is the pendant only. Add a gold Adornme Chain in your length.";
// Every pendant is sold without a chain (in every metal). Only the Engravable Necklace comes on its chain.
const CHAIN_LINK = "trinity-collection.html#chains";
function adornmeChainLine(product) {
  if (!product || product.category !== "pendants") return "";
  return `Chain sold separately. <a href="${CHAIN_LINK}">Choose your chain →</a>`;
}

// prices[metal][drop]  — drop key is "synthetic" / "pearl"; pieces without a drop use "none";
// the Adornme Chain uses its length ("16″", "18″", "24″") instead of a drop.
const PRODUCTS = [
  {
    id: "engravable-necklace", title: "The Bleeding Heart Engravable Necklace",
    seoTitle: "Engraved Initial Heart Necklace, Pearl or Stone Drop", seoDescription: "A personalized initial heart necklace: our 17mm signature heart, engraved with an initial, on a fine chain with a pearl or stone drop.",
    collection: "bleeding-heart", category: "necklaces",
    drops: ["synthetic", "pearl"],
    initialPhotos: "assets/products/initials/engravable-necklace/",   // blank.jpg + A.jpg … Z.jpg (the chosen letter engraved)
    prices: { silver: { synthetic: 325, pearl: 325 }, plated: { synthetic: 345, pearl: 345 }, gold14: { synthetic: 1680, pearl: 1680, diamond: 1880 }, gold18: { synthetic: 2310, pearl: 2310, diamond: 2510 } },
    goldDrops: ["synthetic", "pearl", "diamond"],
    image: "assets/products/engravable-necklace.jpeg", imageInitial: "assets/products/engravable-necklace.jpeg",
    sizes: NECKLACE_LENGTHS, defaultSize: "18″",
    canHaveInitial: true, canEngrave: true,
    lede: "Our engravable 17mm signature heart on a fine chain.",
    materials: "Sterling silver, 18K gold plated sterling silver, or 14K / 18K solid gold. A synthetic stone or freshwater pearl drop. Fine cable chain in 16″, 18″, or 24″.",
  },
  {
    id: "engravable-pendant", title: "The Bleeding Heart Engravable Pendant",
    seoTitle: "Engraved Initial Heart Pendant, Pearl or Stone Drop", seoDescription: "An engraved initial heart pendant: the 17mm heart with a flatter face made to hold an initial, finished with a pearl or stone drop.",
    collection: "bleeding-heart", category: "pendants",
    drops: ["synthetic", "pearl"],
    initialPhotos: "assets/products/initials/engravable-pendant/",   // blank.jpg + A.jpg … Z.jpg (the chosen letter engraved)
    prices: { silver: { synthetic: 295, pearl: 295 }, plated: { synthetic: 315, pearl: 315 }, gold14: { synthetic: 1140, pearl: 1140, diamond: 1340 }, gold18: { synthetic: 1530, pearl: 1530, diamond: 1730 } },
    goldDrops: ["synthetic", "pearl", "diamond"],
    image: "assets/products/engravable-pendant.jpeg", imageInitial: "assets/products/engravable-pendant.jpeg",
    sizes: null, canHaveInitial: true, canEngrave: true,
    lede: "The engravable 17mm heart, pendant only — a flatter face made to hold your engraving.",
    materials: "Sterling silver, 18K gold plated sterling silver, or 14K / 18K solid gold. A synthetic stone or freshwater pearl drop. Pendant bail; chain sold separately.",
  },
  {
    id: "classic-pendant", title: "The Bleeding Heart Classic Pendant",
    seoTitle: "Classic Heart Pendant with Pearl or Stone Drop", seoDescription: "A classic heart pendant: the original rounded Bleeding Heart, soft and dimensional, 15mm, with a pearl or stone drop.",
    collection: "bleeding-heart", category: "pendants",
    drops: ["synthetic", "pearl"],
    prices: { silver: { synthetic: 245, pearl: 245 }, plated: { synthetic: 265, pearl: 265 }, gold14: { synthetic: 945, pearl: 945, diamond: 1145 }, gold18: { synthetic: 1285, pearl: 1285, diamond: 1485 } },
    goldDrops: ["synthetic", "pearl", "diamond"],
    image: "assets/products/classic-pendant.jpeg", imageInitial: "assets/products/classic-pendant.jpeg",
    sizes: null, canHaveInitial: false, canEngrave: false,
    lede: "The original rounded Bleeding Heart — soft, dimensional, worn as the pure bloom. 15mm.",
    materials: "Sterling silver, 18K gold plated sterling silver, or 14K / 18K solid gold. A synthetic stone or freshwater pearl drop. Pendant bail; chain sold separately.",
  },
  {
    id: "stone-pendant", title: "The Bleeding Heart Stone Pendant",
    seoTitle: "Pink Heart Pendant with Sparkling Drop", seoDescription: "A pink heart pendant: a carved 10mm pink heart stone set with a sparkling drop, a sweet gift for her.",
    collection: "bleeding-heart", category: "pendants",
    drops: ["synthetic"], stoneHeart: true,
    prices: { silver: { synthetic: 215 }, plated: { synthetic: 235 }, gold14: { synthetic: 650, diamond: 850 }, gold18: { synthetic: 950, diamond: 1150 } },
    goldDrops: ["synthetic", "diamond"],
    image: "assets/products/stone-pendant.jpeg", imageInitial: "assets/products/stone-pendant.jpeg",
    sizes: null, canHaveInitial: false, canEngrave: false,
    lede: "A carved 10mm pink heart stone, set as a pendant with a sparkling drop.",
    materials: "Sterling silver, 18K gold plated sterling silver, or 14K / 18K solid gold. Carved 10mm synthetic pink heart stone and synthetic stone drop. Pendant bail; chain sold separately.",
  },
  {
    id: "engravable-ring", title: "The Bleeding Heart Engravable Ring",
    seoTitle: "Engraved Initial Heart Ring, Pearl or Stone Drop", seoDescription: "An engraved initial heart ring: a 12mm engravable heart on a slim band, with a pearl or stone drop.",
    collection: "bleeding-heart", category: "rings",
    drops: ["synthetic", "pearl"],
    initialPhotos: "assets/products/initials/engravable-ring/",   // blank.jpg + A.jpg … Z.jpg (the chosen letter engraved)
    prices: { silver: { synthetic: 275, pearl: 275 }, plated: { synthetic: 295, pearl: 295 }, gold14: { synthetic: 1285, pearl: 1285, diamond: 1485 }, gold18: { synthetic: 1725, pearl: 1725, diamond: 1925 } },
    goldDrops: ["synthetic", "pearl", "diamond"],
    image: "assets/products/engravable-ring.jpeg", imageInitial: "assets/products/engravable-ring.jpeg",
    sizes: RING_SIZES, defaultSize: "6",
    canHaveInitial: true, canEngrave: true,
    lede: "The engravable heart on a slim band — 12mm.",
    materials: "Sterling silver, 18K gold plated sterling silver, or 14K / 18K solid gold. A synthetic stone or freshwater pearl drop.",
  },
  {
    id: "stone-ring", title: "The Bleeding Heart Stone Ring",
    seoTitle: "Pink Heart Stone Ring", seoDescription: "A pink heart ring: a carved 10mm pink heart stone on a slim band, with a sparkling drop.",
    collection: "bleeding-heart", category: "rings",
    drops: ["synthetic"], stoneHeart: true,
    prices: { silver: { synthetic: 245 }, plated: { synthetic: 265 }, gold14: { synthetic: 1075, diamond: 1275 }, gold18: { synthetic: 1450, diamond: 1650 } },
    goldDrops: ["synthetic", "diamond"],
    image: "assets/products/stone-ring.jpeg", imageInitial: "assets/products/stone-ring.jpeg",
    sizes: RING_SIZES, defaultSize: "6",
    canHaveInitial: false, canEngrave: false,
    lede: "A carved 10mm pink heart stone on a slim band.",
    materials: "Sterling silver, 18K gold plated sterling silver, or 14K / 18K solid gold. Carved 10mm synthetic pink heart stone and synthetic stone drop.",
  },
  {
    id: "engravable-stud", title: "The Bleeding Heart Engravable Stud Earrings",
    seoTitle: "Engraved Initial Heart Stud Earrings, Pearl or Stone Drop", seoDescription: "Engraved initial heart stud earrings: a pair of 12mm engravable hearts, each with a pearl or stone drop.",
    collection: "bleeding-heart", category: "earrings",
    drops: ["synthetic", "pearl"],
    initialPhotos: "assets/products/initials/engravable-stud/",   // blank.jpg + A.jpg … Z.jpg (the chosen letter engraved)
    prices: { silver: { synthetic: 315, pearl: 315 }, plated: { synthetic: 335, pearl: 335 }, gold14: { synthetic: 1090, pearl: 1090, diamond: 1490 }, gold18: { synthetic: 1590, pearl: 1590, diamond: 1990 } },
    goldDrops: ["synthetic", "pearl", "diamond"],
    image: "assets/products/engravable-stud.jpeg", imageInitial: "assets/products/engravable-stud.jpeg",
    sizes: null, canHaveInitial: true, canEngrave: true,
    lede: "A pair of engravable 12mm heart studs, each with a drop.",
    materials: "Sterling silver, 18K gold plated sterling silver, or 14K / 18K solid gold. Two synthetic stone or freshwater pearl drops. Posts and backings.",
  },
  {
    id: "engravable-chain-ear", title: "The Bleeding Heart Engravable Chain Earrings",
    seoTitle: "Engraved Initial Heart Drop Earrings on Chain", seoDescription: "Engraved initial heart drop earrings: 12mm engravable hearts on delicate chain, each with a pearl or stone drop.",
    collection: "bleeding-heart", category: "earrings",
    drops: ["synthetic", "pearl"],
    initialPhotos: "assets/products/initials/engravable-chain-ear/",   // blank.jpg + A.jpg … Z.jpg (the chosen letter engraved)
    prices: { silver: { synthetic: 365, pearl: 365 }, plated: { synthetic: 385, pearl: 385 }, gold14: { synthetic: 1245, pearl: 1245, diamond: 1645 }, gold18: { synthetic: 1805, pearl: 1805, diamond: 2205 } },
    goldDrops: ["synthetic", "pearl", "diamond"],
    image: "assets/products/engravable-chain-ear.jpeg", imageInitial: "assets/products/engravable-chain-ear.jpeg",
    sizes: null, canHaveInitial: true, canEngrave: true,
    lede: "Engravable 12mm heart drop earrings on delicate chain.",
    materials: "Sterling silver, 18K gold plated sterling silver, or 14K / 18K solid gold. Two synthetic stone or freshwater pearl drops. Chain and backings.",
  },
  {
    id: "stone-stud", title: "The Bleeding Heart Stone Stud Earrings",
    seoTitle: "Pink Heart Stud Earrings", seoDescription: "Pink heart stud earrings: carved 8mm pink heart stones with a sparkling drop, kept light for every day.",
    collection: "bleeding-heart", category: "earrings",
    drops: ["synthetic"], stoneHeart: true,
    prices: { silver: { synthetic: 275 }, plated: { synthetic: 295 }, gold14: { synthetic: 895, diamond: 1295 }, gold18: { synthetic: 1090, diamond: 1490 } },
    goldDrops: ["synthetic", "diamond"],
    image: "assets/products/stone-stud.jpeg", imageInitial: "assets/products/stone-stud.jpeg",
    sizes: null, canHaveInitial: false, canEngrave: false,
    lede: "Carved 8mm pink heart stone studs — kept light for the ears.",
    materials: "Sterling silver, 18K gold plated sterling silver, or 14K / 18K solid gold. Two carved 8mm synthetic pink heart stones and synthetic stone drops. Posts and backings.",
  },
  {
    id: "stone-hook", title: "The Bleeding Heart Stone Hook Earrings",
    seoTitle: "Pink Heart Dangle Earrings, Hook Style", seoDescription: "Pink heart dangle earrings: carved 10mm pink heart stones on easy hooks, each with a sparkling drop.",
    collection: "bleeding-heart", category: "earrings",
    drops: ["synthetic"], stoneHeart: true,
    prices: { silver: { synthetic: 315 }, plated: { synthetic: 335 }, gold14: { synthetic: 950, diamond: 1350 }, gold18: { synthetic: 1190, diamond: 1590 } },
    goldDrops: ["synthetic", "diamond"],
    image: "assets/products/stone-hook.jpeg", imageInitial: "assets/products/stone-hook.jpeg",
    sizes: null, canHaveInitial: false, canEngrave: false,
    lede: "Carved 10mm pink heart stones on easy hook earrings.",
    materials: "Sterling silver, 18K gold plated sterling silver, or 14K / 18K solid gold. Two carved 10mm synthetic pink heart stones and synthetic stone drops. Ear hooks.",
  },
  {
    id: "stone-chain-ear", title: "The Bleeding Heart Stone Chain Earrings",
    seoTitle: "Pink Heart Chain Drop Earrings", seoDescription: "Pink heart chain drop earrings: carved 10mm pink heart stones on delicate chain, each with a sparkling drop.",
    collection: "bleeding-heart", category: "earrings",
    drops: ["synthetic"], stoneHeart: true,
    prices: { silver: { synthetic: 345 }, plated: { synthetic: 365 }, gold14: { synthetic: 950, diamond: 1350 }, gold18: { synthetic: 1350, diamond: 1750 } },
    goldDrops: ["synthetic", "diamond"],
    image: "assets/products/stone-chain-ear.jpeg", imageInitial: "assets/products/stone-chain-ear.jpeg",
    sizes: null, canHaveInitial: false, canEngrave: false,
    lede: "Carved 10mm pink heart stone drop earrings on chain.",
    materials: "Sterling silver, 18K gold plated sterling silver, or 14K / 18K solid gold. Two carved 10mm synthetic pink heart stones and synthetic stone drops. Chain and backings.",
  },
  {
    id: "classic-chain-ear", title: "The Bleeding Heart Classic Chain Earrings",
    seoTitle: "Heart Chain Drop Earrings, Pearl or Stone Drop", seoDescription: "Heart chain drop earrings: the rounded 15mm Classic heart on delicate chain, with a pearl or stone drop.",
    collection: "bleeding-heart", category: "earrings",
    drops: ["synthetic", "pearl"],
    prices: { silver: { synthetic: 345, pearl: 345 }, plated: { synthetic: 365, pearl: 365 }, gold14: { synthetic: 2045, pearl: 2045, diamond: 2445 }, gold18: { synthetic: 2790, pearl: 2790, diamond: 3190 } },
    goldDrops: ["synthetic", "pearl", "diamond"],
    image: "assets/products/classic-chain-ear.jpeg", imageInitial: "assets/products/classic-chain-ear.jpeg",
    sizes: null, canHaveInitial: false, canEngrave: false,
    lede: "The rounded 15mm Classic heart as chain drop earrings.",
    materials: "Sterling silver, 18K gold plated sterling silver, or 14K / 18K solid gold. Two synthetic stone or freshwater pearl drops. Chain and backings.",
  },
  {
    id: "flower-cross", title: "Flower Cross",
    seoTitle: "Flower Cross Pendant with Pearl Drop for Women", seoDescription: "A flower cross pendant for women: a cross softened by an enamel bloom and a freshwater pearl drop, a gift for baptism, Communion or Confirmation.",
    collection: "devotion", category: "pendants",
    drops: ["pearl"],
    prices: { silver: { pearl: 175 }, plated: { pearl: 195 }, gold14: { pearl: 665 }, gold18: { pearl: 960 } },
    goldDrops: ["pearl"],
    image: "assets/products/flower-cross.jpeg", imageInitial: "assets/products/flower-cross.jpeg",
    canHaveInitial: false, canEngrave: true,
    lede: "A cross softened by a flowering bloom and a pearl drop.",
    materials: "Sterling silver, 18K gold plated sterling silver, or 14K / 18K solid gold. Enamel bloom. Freshwater pearl drop. Pendant bail; chain sold separately.",
  },
  {
    id: "heart-cross", title: "Heart Cross",
    seoTitle: "Heart Cross Pendant with Red Stone and Pearl Drop", seoDescription: "A heart cross pendant: a cross holding a heart at its center, with a red stone accent and a freshwater pearl drop.",
    collection: "devotion", category: "pendants",
    drops: ["pearl"],
    prices: { silver: { pearl: 155 }, plated: { pearl: 175 }, gold14: { pearl: 780 }, gold18: { pearl: 1065 } },
    goldDrops: ["pearl"],
    image: "assets/products/heart-cross.jpeg", imageInitial: "assets/products/heart-cross.jpeg",
    canHaveInitial: false, canEngrave: true,
    lede: "A cross holding a heart at its center, with a pearl drop below.",
    materials: "Sterling silver, 18K gold plated sterling silver, or 14K / 18K solid gold. Red synthetic ruby accent. Freshwater pearl drop. Pendant bail; chain sold separately.",
  },
  {
    id: "christ-risen", title: "Christ Risen",
    seoTitle: "Christ Risen Jesus Pendant with Pearl Drop", seoDescription: "A Christ Risen pendant: Jesus rising in triumph, arms raised, heart held below, with a red stone accent and a freshwater pearl drop.",
    collection: "devotion", category: "pendants",
    drops: ["pearl"],
    prices: { silver: { pearl: 225 }, plated: { pearl: 245 }, gold14: { pearl: 750 }, gold18: { pearl: 1065 } },
    goldDrops: ["pearl"],
    image: "assets/products/christ-risen.jpeg", imageInitial: "assets/products/christ-risen.jpeg",
    canHaveInitial: false, canEngrave: true,
    lede: "Christ rising in triumph, arms raised, heart held below.",
    materials: "Sterling silver, 18K gold plated sterling silver, or 14K / 18K solid gold. Red synthetic ruby accent. Freshwater pearl drop. Pendant bail; chain sold separately.",
  },
  {
    id: "adornme-chain", title: "The Adornme Chain",
    seoTitle: "Fine Cable Chain Necklace, 16, 18 or 24 Inch", seoDescription: "A fine cable chain necklace in 16″, 18″ or 24″, made to wear with any Adornme pendant.",
    collection: "chain", category: "chains",
    drops: [], lengthPricing: true,
    prices: { silver: { "16″": 20, "18″": 25, "24″": 30 }, plated: { "16″": 30, "18″": 35, "24″": 40 }, gold14: { "16″": 400, "18″": 450, "24″": 550 }, gold18: { "16″": 575, "18″": 625, "24″": 795 } },
    image: "assets/products/adornme-chain.png", imageInitial: "assets/products/adornme-chain.png",
    sizes: NECKLACE_LENGTHS, defaultSize: "18″",
    canHaveInitial: false, canEngrave: false,
    lede: "Sold separately, in three lengths — ready for any Adornme pendant.",
    materials: "Sterling silver, 18K gold plated sterling silver, or 14K / 18K solid gold. Fine cable-link in 16″, 18″, or 24″.",
  },
  {
    id: "pearl-bracelet", title: "The Bleeding Heart Pearl Bracelet",
    seoTitle: "Initial Pearl Bracelet with Six Engraved Hearts", seoDescription: "A personalized initial pearl bracelet: six engravable hearts on a strand of freshwater pearls, each with a pearl drop.",
    collection: "bleeding-heart", category: "bracelets",
    drops: ["pearl"],
    prices: { silver: { pearl: 540 }, plated: { pearl: 570 }, gold14: { pearl: 2465 }, gold18: { pearl: 3235 } },
    goldDrops: ["pearl"],
    image: "assets/products/pearl-bracelet-six-hearts.jpg", imageInitial: "assets/products/pearl-bracelet-six-hearts.jpg",
    sizes: ["6.5–7″", "7–7.5″"], defaultSize: "7–7.5″",
    canHaveInitial: true, canEngrave: false,   // hearts too small for an engraving; an initial fits
    lede: "Six engravable hearts on a strand of freshwater pearls, each with a pearl drop — a bracelet of initials.",
    materials: "Sterling silver, 18K gold plated sterling silver, or 14K / 18K solid gold. Six engravable hearts, each with a freshwater pearl drop, on a strand of freshwater pearls.",
  },
  {
    id: "pearl-necklace", title: "The Bleeding Heart Pearl Necklace",
    seoTitle: "Initial Pearl Necklace with Ten Engraved Hearts", seoDescription: "A personalized initial pearl necklace: ten engravable hearts on a strand of freshwater pearls, each with a pearl drop.",
    collection: "bleeding-heart", category: "necklaces",
    drops: ["pearl"],
    prices: { silver: { pearl: 810 }, plated: { pearl: 840 }, gold14: { pearl: 4110 }, gold18: { pearl: 5395 } },
    goldDrops: ["pearl"],
    image: "assets/products/pearl-necklace.jpg", imageInitial: "assets/products/pearl-necklace.jpg",
    sizes: NECKLACE_LENGTHS, defaultSize: "18″",
    canHaveInitial: true, canEngrave: false,   // hearts too small for an engraving; an initial fits
    lede: "Ten engravable hearts on a strand of freshwater pearls, each with a pearl drop — a necklace of initials.",
    materials: "Sterling silver, 18K gold plated sterling silver, or 14K / 18K solid gold. Ten engravable hearts, each with a freshwater pearl drop, on a strand of freshwater pearls, in 16″, 18″, or 24″.",
  },
  {
    id: "open-heart", title: "The Open Heart Pendant",
    seoTitle: "Open Heart Initial Pendant with Pink and Yellow Stones", seoDescription: "An open heart initial pendant: a 21mm open heart with your initial suspended within, framed by leaves set with pink and yellow stones.",
    collection: "bleeding-heart", category: "pendants",
    initialPhotos: "assets/products/initials/open-heart/",
    drops: ["synthetic", "pearl"],
    prices: { silver: { synthetic: 345, pearl: 345 }, plated: { synthetic: 365, pearl: 365 }, gold14: { synthetic: 1340, pearl: 1340, diamond: 1540 }, gold18: { synthetic: 1805, pearl: 1805, diamond: 2005 } },
    goldDrops: ["synthetic", "pearl", "diamond"],
    image: "assets/products/open-heart.jpeg", imageInitial: "assets/products/open-heart.jpeg",
    canHaveInitial: true, initialRequired: true, canEngrave: false,
    lede: "An open 21mm heart with your initial suspended within — framed by leaves set with pink and yellow stones.",
    materials: "Sterling silver, 18K gold plated sterling silver, or 14K / 18K solid gold. Open heart with a dangling initial. Leaves set with small pink and yellow synthetic stones. A synthetic stone or freshwater pearl drop. Pendant bail; chain sold separately.",
  },
  {
    id: "mens-christ-pendant", title: "Christ Risen Pendant for Men",
    seoTitle: "Men's Christ Risen Jesus Pendant, Christian Gift for Him", seoDescription: "A men's Christ Risen pendant: Jesus rising in triumph, arms open, a small golden stone at his center, designed for him.",
    collection: "for-him", category: "pendants",
    drops: [],
    prices: { silver: { none: 345 }, plated: { none: 365 }, gold14: { none: 1500 }, gold18: { none: 2035 } },
    image: "assets/products/christ-risen-mens-pendant.jpeg", imageInitial: "assets/products/christ-risen-mens-pendant.jpeg",
    canHaveInitial: false, canEngrave: true,
    lede: "Christ rising in triumph, arms open, a small golden heart-stone at his center — designed for him.",
    materials: "Sterling silver, 18K gold plated sterling silver, or 14K / 18K solid gold. Small yellow synthetic center stone. A larger, bolder figure. Pendant bail; chain sold separately.",
  },
  {
    id: "mens-christ-ring", title: "Christ Risen Ring for Men",
    seoTitle: "Men's Christ Risen Ring, Christian Jesus Ring for Him", seoDescription: "A men's Christ Risen ring: a bold, substantial band carrying the risen Christ, a statement of faith you can feel.",
    collection: "for-him", category: "rings",
    drops: [],
    prices: { silver: { none: 375 }, plated: { none: 395 }, gold14: { none: 2450 }, gold18: { none: 3350 } },
    image: "assets/products/christ-risen-mens-ring.jpeg", imageInitial: "assets/products/christ-risen-mens-ring.jpeg",
    sizes: ["8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "13"], defaultSize: "10",
    canHaveInitial: false, canEngrave: true,
    lede: "A bold, substantial ring carrying the risen Christ — a statement of faith you can feel.",
    materials: "Sterling silver, 18K gold plated sterling silver, or 14K / 18K solid gold. Small yellow synthetic center stone. A heavy, substantial band.",
  },
];

// Hidden for now (not shown anywhere, not in Shopify). Kept so it can come back later.
const HIDDEN_PRODUCTS = [
  { id: "cuff", title: "The Bleeding Heart Cuff in Mother-of-Pearl", collection: "bleeding-heart", category: "bracelets",
    image: "assets/products/cuff.jpeg", note: "Hidden Oct 28 2026 until overseas production." },
];

// ---- Helpers ----
// Price key for a selection: the drop id, "none", or the chain length.
function adornmePriceKey(product, drop, size) {
  if (product.lengthPricing) return size || product.defaultSize;
  if (product.drops && product.drops.length) return drop || product.drops[0];
  return "none";
}
// Local (fallback) price for one selection. Gold on a piece without gold prices returns null (quote).
function adornmeGetMetalPrice(product, metal, drop, size) {
  const table = product.prices && product.prices[metal];
  if (!table) return null;
  const v = table[adornmePriceKey(product, drop, size)];
  return typeof v === "number" ? v : null;
}
// True when the piece has 14K / 18K gold prices (sold with Add to bag).
function adornmeHasGold(product) {
  return !!(product && product.prices && product.prices.gold14 && product.prices.gold18);
}
// Metals offered for a piece on the shop pages: Silver, Gold Plated, plus 14K / 18K when priced.
function adornmeMetalsFor(product) {
  return adornmeHasGold(product) ? [...SHOP_METALS, ...GOLD_METALS] : SHOP_METALS.slice();
}
// Drop choices for a piece in a metal. In gold: the piece's goldDrops (adds Lab Diamond where offered).
function adornmeDropsFor(product, metal) {
  if (METALS[metal] && METALS[metal].gold && adornmeHasGold(product) && product.goldDrops) return product.goldDrops;
  return product.drops || [];
}
// Lowest price in one metal (e.g. "14K from $…"), or null.
function adornmeMetalFrom(product, metal) {
  const t = product.prices && product.prices[metal];
  if (!t) return null;
  const v = Object.values(t).filter((x) => typeof x === "number");
  return v.length ? Math.min(...v) : null;
}
// Photo with the chosen initial engraved (pieces with `initialPhotos`), or null. "—" = the blank heart.
function adornmeInitialPhoto(product, initial) {
  if (!product || !product.initialPhotos) return null;
  return product.initialPhotos + (initial && /^[A-Z]$/.test(initial) ? initial : "blank") + ".jpg";
}
// Lowest price across the shop metals (Silver, Gold Plated).
function adornmeGetFromPrice(product) {
  const all = [];
  for (const m of SHOP_METALS) {
    const t = product.prices && product.prices[m];
    if (t) all.push(...Object.values(t).filter((x) => typeof x === "number"));
  }
  return all.length ? Math.min(...all) : null;
}
// Option values Shopify expects for a selection (names match the CSV option names).
function adornmeShopifyOptions(product, metal, drop, size) {
  const opts = { Metal: METALS[metal] && METALS[metal].shopify };
  if (product.lengthPricing) opts.Length = size || product.defaultSize;
  else if (product.drops && product.drops.length) opts.Drop = DROPS[drop || product.drops[0]].shopify;
  return opts;
}
// Mail link for a quote request (solid gold or lab diamond).
function adornmeQuoteMailto(lines, pieceTitle) {
  const subject = `Quote request: ${pieceTitle}`;
  const body = `Hi Mira,\n\nI'd love a quote for this piece:\n\n${lines.join("\n")}\n\nThank you!`;
  return `mailto:${QUOTE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

if (typeof window !== "undefined") {
  Object.assign(window, {
    METALS, SHOP_METALS, GOLD_METALS, CUSTOMIZE_METALS, METAL_LABELS, DROPS, GOLD_QUOTE_DROPS, HEART_STONES, GOLD_COLORS,
    QUOTE_EMAIL, GOLD_NOTE, GOLD_PENDANT_NOTE, CHAIN_LINK, PRODUCTS, HIDDEN_PRODUCTS,
    adornmePriceKey, adornmeGetMetalPrice, adornmeGetFromPrice, adornmeShopifyOptions, adornmeQuoteMailto,
    adornmeHasGold, adornmeMetalsFor, adornmeDropsFor, adornmeMetalFrom, adornmeInitialPhoto, adornmeChainLine,
  });
  window.ADORNME_METAL_LABELS = METAL_LABELS;
}
