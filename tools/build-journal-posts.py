#!/usr/bin/env python3
"""Builds the Journal guide pages (journal/<slug>.html), the Guides list on journal.html,
and their sitemap entries. Content approved by Mira on Dec 15 2026 (doc "Adornme Journal posts").
Run: python3 tools/build-journal-posts.py
"""
import html, json, os, re

ROOT = os.path.join(os.path.dirname(__file__), "..")
SITE = "https://www.adornme.ai"
DATE = "2026-12-15"
J = "https://www.adornme.ai/jewelry/"

POSTS = [
  {
    "slug": "christian-necklaces-for-women",
    "title": "Christian Necklaces for Women: How to Choose a Cross Necklace | Adornme",
    "h1": "Christian necklaces for women: how to choose a cross necklace",
    "desc": "How to choose a cross necklace for women: the meaning, the metal, the chain length and an engraving on the back, with three faith pendants from the Adornme Devotion Collection.",
    "eyebrow": "Faith guide",
    "image": "assets/products/heart-cross.jpeg", "image_alt": "Adornme Heart Cross pendant with a red stone and a pearl drop",
    "md": f"""
A cross necklace is one of the oldest ways to carry faith close. For many women it becomes the one piece they never take off: worn to church, to work, through the good weeks and the hard ones. Because it will be worn that often, it is worth choosing slowly.

### Start with the meaning

Some women want a simple cross. Others want a cross that also holds something of their own story: a heart, a flower, the risen Christ. Ask what the piece should remind you of on the days you need it most, then choose the design that says it.

### Choose the metal

- **Sterling silver** is light and easy to wear every day.
- **18K gold plated sterling silver** gives the warmth of gold over a silver base.
- **14K or 18K solid gold**, in yellow, white or rose gold, is the piece you keep for a lifetime and pass on.

### Choose the chain length

A 16″ chain sits near the collarbone. 18″ falls just below it and suits most necklines. 24″ hangs lower, for layering or wearing over a sweater. Every Adornme cross is a pendant, so you can pair it with [The Adornme Chain]({J}adornme-chain.html) in the length you like.

### Add a private word

An engraving on the back turns a cross into a keepsake: a date, a name or a verse reference such as "Ps 23". Adornme engraves up to 25 characters by hand, free.

## Three crosses from the Devotion Collection

**[Flower Cross]({J}flower-cross.html).** A cross softened by an enamel bloom, with a freshwater pearl drop below. For the woman whose faith is gentle and steady.

**[Heart Cross]({J}heart-cross.html).** A cross holding a heart at its center, with a small red stone accent and a pearl drop. Love and faith in one piece.

**[Christ Risen]({J}christ-risen.html).** Christ rising in triumph, arms raised, a heart held below. Where a crucifix shows Christ on the cross, this piece shows the resurrection, a reminder that hard chapters are not the end of the story.

## Christian or Catholic?

Many women search for a "Christian necklace" or a "Catholic necklace." All three pieces are made for both. The cross belongs to every Christian tradition, and Christ Risen speaks to the hope at the center of the faith.

## Made close to the hand that draws them

Every Devotion piece is designed in Newport Beach and made in Downtown Los Angeles. [See the Devotion Collection]({SITE}/trinity-collection.html) and choose the one that carries your story.
""",
  },
  {
    "slug": "initial-necklace-guide",
    "title": "Initial Necklace Guide: How to Choose a Personalized Letter Necklace | Adornme",
    "h1": "How to choose an initial necklace",
    "desc": "How to choose an initial necklace or initial bracelet: whose letter to wear, one letter or many, the metal and the length, with Adornme's engraved heart pieces.",
    "eyebrow": "Gift guide",
    "image": "assets/products/engravable-necklace.jpeg", "image_alt": "Adornme engraved initial heart necklace with the letter M",
    "md": f"""
An initial necklace is one of the simplest ways to wear a story. One letter can stand for your own name, a child, a partner, a mother, or someone you have lost. Nobody else needs to know what it means. You do.

### Whose initial?

- **Your own.** A quiet reminder of who you are and who you are becoming.
- **Your children's.** One letter for each child, worn together.
- **A partner's.** A small, everyday sign of a promise.
- **In memory.** A loved one's initial kept close to the heart.

### One letter or many?

One letter on a single heart is clean and easy to wear every day. Several letters suit a family, a group of sisters or a circle of friends. Adornme makes both.

## Four initial pieces from Adornme

**[The Bleeding Heart Engravable Necklace]({J}engravable-necklace.html).** Our 17mm signature heart, engraved with an initial, on a fine chain in 16″, 18″ or 24″, with a freshwater pearl or stone drop. You can also add up to 25 characters on the back, such as a date or a name, free.

**[The Open Heart Pendant]({J}open-heart.html).** An open 21mm heart with your initial suspended inside, framed by leaves set with small pink and yellow stones. A pendant to wear on [The Adornme Chain]({J}adornme-chain.html).

**[The Bleeding Heart Pearl Necklace]({J}pearl-necklace.html).** Ten engravable hearts on a strand of freshwater pearls, each heart with a pearl drop. A necklace of initials for a whole family.

**[The Bleeding Heart Pearl Bracelet]({J}pearl-bracelet.html).** Six engravable hearts on freshwater pearls: an initial bracelet that holds the names you carry.

### Choose the metal and the length

Every piece comes in sterling silver, 18K gold plated sterling silver, or 14K or 18K solid gold in yellow, white or rose. For necklaces, 16″ sits at the collarbone, 18″ just below it, and 24″ lower for layering. The Pearl Bracelet comes in two sizes, 6.5–7″ and 7–7.5″. Our [sizing guide]({SITE}/materials.html) helps you choose.

## When to give an initial necklace

A new baby, Mother's Day, a wedding or anniversary, a graduation, a hard season that someone came through. An initial says "I thought about you, specifically." That is what makes it one of the most personal gifts you can give.

[Choose your initial piece]({SITE}/trinity-collection.html). Designed in Newport Beach, made in Downtown Los Angeles.
""",
  },
  {
    "slug": "valentines-day-heart-jewelry",
    "title": "Heart Jewelry for Valentine's Day: Heart Necklaces, Rings and Earrings | Adornme",
    "h1": "Heart jewelry for Valentine's Day",
    "desc": "A Valentine's Day guide to heart jewelry: heart necklaces, pink heart pendants, heart rings and heart earrings, and how to make the gift personal with an initial or engraving.",
    "eyebrow": "Gift guide",
    "image": "assets/products/stone-pendant.jpeg", "image_alt": "Adornme pink heart stone pendant with a sparkling drop",
    "md": f"""
The heart is the most given symbol on Valentine's Day, which is exactly why so many heart gifts end up in a drawer. The ones that stay on carry something only she would recognize: her initial, a date that belongs to the two of you, a stone in the color she loves.

### Why our hearts have a drop

Every Bleeding Heart piece is drawn from the bleeding heart flower, whose blooms are heart-shaped with a small drop hanging beneath. That is why each of our hearts carries a freshwater pearl or a stone drop: love, and what love leaves behind.

## Heart necklaces

- **[The Bleeding Heart Engravable Necklace]({J}engravable-necklace.html).** Our 17mm signature heart with her initial, on a fine chain.
- **[The Bleeding Heart Classic Pendant]({J}classic-pendant.html).** The original rounded heart, soft and dimensional, 15mm.
- **[The Bleeding Heart Stone Pendant]({J}stone-pendant.html).** A carved 10mm pink heart stone with a sparkling drop: the pink heart necklace.

## Heart rings

- **[The Bleeding Heart Engravable Ring]({J}engravable-ring.html).** A 12mm engravable heart on a slim band.
- **[The Bleeding Heart Stone Ring]({J}stone-ring.html).** A carved 10mm pink heart stone on a slim band.

Not sure of her ring size? Borrow a ring she wears on the same finger and compare it with our [sizing guide]({SITE}/materials.html).

## Heart earrings

- **[Engravable Stud Earrings]({J}engravable-stud.html).** A pair of 12mm hearts, each with a pearl or stone drop.
- **[Stone Stud Earrings]({J}stone-stud.html).** Carved 8mm pink hearts, light enough for every day.
- **[Stone Hook Earrings]({J}stone-hook.html).** Carved 10mm pink hearts on easy hooks.

## Make it hers

- **An initial.** Hers, yours, or both on two pieces.
- **An engraving.** Up to 25 characters on the back, free: the date you met, "always," a word only she knows.
- **The metal.** Sterling silver, 18K gold plated sterling silver, or 14K or 18K solid gold in yellow, white or rose.

The initial and engraving are offered on the engravable pieces. A heart says "I love you." A heart with her initial says "I know you." [Find her heart]({SITE}/trinity-collection.html). Designed in Newport Beach, made in Downtown Los Angeles.
""",
  },
  {
    "slug": "baptism-communion-confirmation-gifts",
    "title": "Baptism, First Communion and Confirmation Gifts: Faith Jewelry to Keep | Adornme",
    "h1": "Baptism, First Communion and Confirmation gifts",
    "desc": "Meaningful sacrament gifts: cross and Christ Risen pendants, initial pieces and faith jewelry for him, with the date engraved on the back so the day is never forgotten.",
    "eyebrow": "Faith guide",
    "image": "assets/products/flower-cross.jpeg", "image_alt": "Adornme Flower Cross pendant with an enamel bloom and pearl drop",
    "md": f"""
A baptism, a First Communion or a Confirmation is one of the few days in a life of faith that everyone remembers. The flowers fade and the photos go into an album. A piece of jewelry, chosen with care and engraved with the date, can be worn for decades and one day passed on.

## Baptism

Jewelry is not safe for babies to wear, so many families choose a piece to keep until the child is older, or a gift for the mother or godmother who brought the child to the font. A [Flower Cross]({J}flower-cross.html) engraved with the baptism date is a keepsake that can be given to the child years later.

## First Communion

A small cross is the classic First Communion gift. The [Flower Cross]({J}flower-cross.html), softened by an enamel bloom and a freshwater pearl drop, suits a young girl and still feels right when she is grown. Pair it with [The Adornme Chain]({J}adornme-chain.html) in the shortest length, 16″.

## Confirmation

Confirmation marks a faith a young person has chosen for themselves, so the gift can be more personal.

- **[Heart Cross]({J}heart-cross.html).** A cross holding a heart at its center, with a red stone accent and a pearl drop.
- **[Christ Risen]({J}christ-risen.html).** Christ rising in triumph, arms raised: a picture of the new life Confirmation celebrates.
- **[Christ Risen Pendant for Men]({J}mens-christ-pendant.html)** and **[Christ Risen Ring for Men]({J}mens-christ-ring.html).** Bolder pieces designed for young men.

## For godparents and sponsors

The people who stand beside a child on these days deserve a thank-you too. An initial piece such as the [Pearl Bracelet]({J}pearl-bracelet.html) or a cross with the child's name engraved on the back tells a godmother what her promise means.

## Engrave the day

Every Devotion piece can carry up to 25 characters on the back, engraved by hand and free: the date, a name, or a short verse reference such as "Jn 3:16." It is the detail that turns a beautiful gift into a family keepsake.

[See the Devotion Collection]({SITE}/trinity-collection.html). Designed in Newport Beach, made in Downtown Los Angeles.
""",
  },
]


def inline(text):
    t = html.escape(text, quote=False)
    t = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", lambda m: f'<a href="{html.escape(m.group(2))}">{m.group(1)}</a>', t)
    t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)
    return t


def md_to_html(md):
    out, items = [], []
    def flush():
        if items:
            out.append('<ul class="guide-list">' + "".join(f"<li>{inline(i)}</li>" for i in items) + "</ul>")
            items.clear()
    for block in md.strip().split("\n\n"):
        lines = block.strip().split("\n")
        if all(l.startswith("- ") for l in lines):
            items.extend(l[2:] for l in lines); flush(); continue
        flush()
        b = block.strip()
        if b.startswith("### "): out.append(f"<h3>{inline(b[4:])}</h3>")
        elif b.startswith("## "): out.append(f"<h2>{inline(b[3:])}</h2>")
        else: out.append(f"<p>{inline(b)}</p>")
    flush()
    return "\n          ".join(out)


GTAG = """  <!-- Google tag (Google Analytics) -->
  <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-MJ9DS9WC"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
  </script>
"""

NAV = """  <nav class="nav" aria-label="Primary navigation">
    <div class="nav-left"><a href="trinity-collection.html">Gallery</a><a href="customize.html">Customize</a></div>
    <a class="logo" href="index.html" aria-label="Adornme home"><strong>ADORNME</strong><span>A love story you can wear</span></a>
    <div class="nav-right"><a href="our-story.html">Story</a><a href="for-him.html">For Him</a></div>
  </nav>"""

FOOTER = """  <footer class="footer">
    <div class="footer-grid">
      <div><div class="footer-mark"><img src="assets/adornme-symbol-mark-adornme.png" alt="Adornme flower-heart symbol"></div><div class="footer-logo">ADORNME</div><p class="footer-tag">A love story you can wear</p></div>
      <div><h3>Shop</h3><a href="trinity-collection.html">Gallery</a><a href="for-him.html">For Him</a><a href="customize.html">Customize</a></div>
      <div><h3>Brand</h3><a href="our-story.html">Our Story</a><a href="journal.html">Journal</a><a href="earn.html">Earn with Adornme</a></div>
      <div><h3>Care</h3><p><a href="mailto:hello@adornme.ai" style="color:inherit;text-decoration:none;">hello@adornme.ai</a></p><a href="shipping.html">Shipping</a><a href="materials.html">Sizing</a></div>
    </div>
    <div class="legal"><span>© 2026 Adornme · Dr. Mira "Mehraein" Mokhberi, Founder</span><span>Designed in Newport Beach · Made in Downtown Los Angeles</span></div>
  </footer>
  <script src="assets/mobile-menu.js"></script>
  <script src="assets/fab.js"></script>"""

STYLE = """  <style>
    .guide { width: min(720px, 100%); margin: 0 auto; }
    .guide-figure { margin: 0 0 36px; }
    .guide-figure img { width: 100%; height: auto; max-height: 520px; object-fit: cover; display: block; }
    .guide-hero h1 { font-size: clamp(34px, 5vw, 58px); line-height: 1.08; }
    .guide-hero { padding-bottom: 40px; }
    .guide h2 { margin-top: 44px; font: italic 400 clamp(28px, 3.6vw, 40px)/1.1 var(--serif); }
    .guide h3 { margin-top: 30px; font: 500 20px/1.3 var(--serif); }
    .guide p, .guide li { color: var(--ink-soft); font-size: 16px; line-height: 1.75; }
    .guide p { margin-top: 16px; }
    .guide-list { margin: 14px 0 0; padding-left: 20px; }
    .guide-list li { margin-top: 8px; }
    .guide a { color: var(--ink); text-decoration: underline; text-underline-offset: 3px; }
    .guide .meta { margin-top: 44px; color: var(--ink-soft); font: 500 12px/1.5 var(--sans); letter-spacing: .12em; }
  </style>"""


def esc(s):
    return html.escape(s, quote=True)


def page(p):
    url = f"{SITE}/journal/{p['slug']}.html"
    img = f"{SITE}/{p['image']}"
    article = {"@context": "https://schema.org", "@type": "Article", "headline": p["h1"], "description": p["desc"],
               "image": [img], "datePublished": DATE, "dateModified": DATE, "mainEntityOfPage": url,
               "author": {"@type": "Person", "name": "Mira Mokhberi", "url": f"{SITE}/our-story.html"},
               "publisher": {"@type": "Organization", "name": "Adornme", "url": f"{SITE}/",
                             "logo": {"@type": "ImageObject", "url": f"{SITE}/assets/adornme-symbol-mark-adornme.png"}}}
    crumbs = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": f"{SITE}/"},
        {"@type": "ListItem", "position": 2, "name": "Journal", "item": f"{SITE}/journal.html"},
        {"@type": "ListItem", "position": 3, "name": p["h1"], "item": url}]}
    ld = lambda o: json.dumps(o, ensure_ascii=False).replace("<", "\\u003c")
    return f"""<!doctype html>
<html lang="en">
<head>
{GTAG}  <meta charset="utf-8">
  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{esc(p['title'])}</title>
  <meta name="description" content="{esc(p['desc'])}">
  <link rel="canonical" href="{url}">
  <meta property="og:site_name" content="Adornme">
  <meta property="og:type" content="article">
  <meta property="og:title" content="{esc(p['title'])}">
  <meta property="og:description" content="{esc(p['desc'])}">
  <meta property="og:url" content="{url}">
  <meta property="og:image" content="{img}">
  <meta property="og:image:alt" content="{esc(p['image_alt'])}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="stylesheet" href="assets/home-gallery-v24.css">
{STYLE}
  <script type="application/ld+json">{ld(article)}</script>
  <script type="application/ld+json">{ld(crumbs)}</script>
</head>
<body>
{NAV}

  <header class="gallery-hero guide-hero">
    <div class="narrow">
      <div class="eyebrow">{esc(p['eyebrow'])} · <a href="journal.html">The Journal</a></div>
      <h1>{esc(p['h1'])}</h1>
    </div>
  </header>

  <main>
    <section>
      <article class="guide">
          <figure class="guide-figure"><img src="{p['image']}" alt="{esc(p['image_alt'])}"></figure>
          {md_to_html(p['md'])}
          <div class="meta">The Journal · December 2026</div>
      </article>
    </section>
  </main>

{FOOTER}
</body>
</html>
"""


os.makedirs(os.path.join(ROOT, "journal"), exist_ok=True)
for p in POSTS:
    with open(os.path.join(ROOT, "journal", p["slug"] + ".html"), "w") as f:
        f.write(page(p))

# Guides list on journal.html (between markers, so it can be rebuilt)
jpath = os.path.join(ROOT, "journal.html")
j = open(jpath).read()
entries = "\n".join(f"""        <article class="journal-entry">
          <div class="eyebrow">{esc(p['eyebrow'])}</div>
          <h2><a href="journal/{p['slug']}.html" style="color:inherit;text-decoration:none;">{esc(p['h1'])}</a></h2>
          <p>{esc(p['desc'])}</p>
          <div class="meta"><a href="journal/{p['slug']}.html">Read the guide →</a></div>
        </article>
""" for p in POSTS)
block = f"        <!-- guides:start -->\n{entries}        <!-- guides:end -->\n"
if "<!-- guides:start -->" in j:
    j = re.sub(r"        <!-- guides:start -->.*?<!-- guides:end -->\n", block, j, flags=re.S)
else:
    j = j.replace('      <div class="journal-list">\n', '      <div class="journal-list">\n' + block, 1)
open(jpath, "w").write(j)

# Sitemap
spath = os.path.join(ROOT, "sitemap.xml")
lines = [l for l in open(spath).read().split("\n") if "/journal/" not in l]
lines = [re.sub(r"(journal\.html</loc><lastmod>)[^<]+", rf"\g<1>{DATE}", l) for l in lines]
i = next(k for k, l in enumerate(lines) if "</urlset>" in l)
lines[i:i] = [f"  <url><loc>{SITE}/journal/{p['slug']}.html</loc><lastmod>{DATE}</lastmod></url>" for p in POSTS]
open(spath, "w").write("\n".join(lines))
print("Built", len(POSTS), "guides")
