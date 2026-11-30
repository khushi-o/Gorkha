// Static site generator for GORKHA'S FOOD. Run: node build.mjs
// Edit config.json (email, WhatsApp, certificate details, etc.) then rebuild.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const cfg = JSON.parse(readFileSync(new URL("./config.json", import.meta.url), "utf8"));
const OUT = new URL("./site/", import.meta.url);
mkdirSync(OUT, { recursive: true });

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const B = cfg.brandName;
const P = cfg.productName;
const waOn = !!cfg.whatsappNumber.replace(/\D/g, "");

/* ---------- icons ---------- */
const ico = {
  leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 4C10 4 4 9 4 15c0 2 1 4 3 5 1-4 4-8 9-10-4 3-6 6-7 10 8 1 11-6 11-16z"/></svg>',
  target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8" fill="currentColor"/></svg>',
  cup: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h14l-1.6 14.5a2 2 0 0 1-2 1.5H8.6a2 2 0 0 1-2-1.5L5 4z"/><path d="M6 9h12"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  insta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1" fill="currentColor"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.25-1.5A9.9 9.9 0 1 0 12.04 2zm0 1.8a8.1 8.1 0 1 1-4.13 15.08l-.3-.18-3.1.89.9-3.02-.2-.31A8.1 8.1 0 0 1 12.04 3.8zm-3.2 3.9c-.2 0-.5.07-.77.37-.26.3-1 .98-1 2.4s1.03 2.78 1.17 2.97c.15.2 2 3.2 4.95 4.36 2.45.97 2.95.78 3.48.73.53-.05 1.7-.7 1.94-1.37.24-.68.24-1.26.17-1.38-.07-.12-.27-.2-.56-.34s-1.7-.84-1.97-.93c-.26-.1-.46-.15-.65.14-.2.3-.74.93-.9 1.12-.17.2-.34.22-.63.07-.3-.14-1.23-.45-2.34-1.44-.87-.77-1.45-1.72-1.62-2.01-.17-.3-.02-.45.13-.6.13-.13.3-.34.43-.51.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.51-.07-.15-.65-1.6-.9-2.18-.23-.56-.47-.48-.65-.49h-.55z"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  logo: '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#2f5d34"/><path transform="translate(8 8)" d="M20 4C10 4 4 9 4 15c0 2 1 4 3 5 1-4 4-8 9-10-4 3-6 6-7 10 8 1 11-6 11-16z" fill="#e6efdc"/></svg>'
};

/* ---------- helpers ---------- */
const mail = `mailto:${cfg.email}`;
const waBtn = (label, cls = "btn btn-wa") =>
  `<a class="${cls}" data-wa href="#" hidden>${label}</a>`;

const pages = [];
function page({ file, key, title, desc, h1Block, body }) {
  pages.push({ file, key, title, desc, h1Block, body });
}

const nav = [
  ["index.html", "home", "Home"],
  ["about.html", "about", "About Us"],
  ["product.html", "product", "Our Product"],
  ["recipes.html", "recipes", "Recipes"],
  ["faqs.html", "faqs", "FAQs"],
  ["contact.html", "contact", "Contact Us"]
];

function layout(p) {
  const fullTitle = p.key === "home" ? `${P} | ${B}` : `${p.title} | ${B}`;
  const canonical = cfg.siteUrl ? `<link rel="canonical" href="${esc(cfg.siteUrl.replace(/\/$/, "") + "/" + (p.file === "index.html" ? "" : p.file))}">` : "";
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(p.desc)}">
${canonical}
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:type" content="website">
<meta property="og:image" content="${cfg.siteUrl ? esc(cfg.siteUrl.replace(/\/$/, "")) + "/" : ""}assets/images/moringa-powder.jpg">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/style.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="container header-inner">
    <a class="logo" href="index.html" aria-label="${esc(B)} home">${ico.logo}<span class="logo-text"><strong>${esc(B)}</strong><span>PURE • SIMPLE • TRACEABLE</span></span></a>
    <button class="menu-btn" aria-label="Menu" aria-expanded="false" aria-controls="site-nav">${ico.menu}</button>
    <nav class="nav" id="site-nav" aria-label="Main">
      ${nav.map(([f, k, l]) => `<a class="nav-link" href="${f}"${k === p.key ? ' aria-current="page"' : ""}>${l}</a>`).join("\n      ")}
      <a class="btn btn-primary btn-sm" href="contact.html">Enquire Now</a>
    </nav>
  </div>
</header>
<main id="main">
${p.h1Block || ""}
${p.body}
</main>
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div>
        <a class="logo" href="index.html">${ico.logo}<span class="logo-text"><strong>${esc(B)}</strong><span>PURE • SIMPLE • TRACEABLE</span></span></a>
        <p style="margin-top:1rem">${esc(P)}.<br>${esc(cfg.tagline)}</p>
      </div>
      <div>
        <h4>Explore</h4>
        <ul>${nav.map(([f, , l]) => `<li><a href="${f}">${l}</a></li>`).join("")}</ul>
      </div>
      <div>
        <h4>Connect</h4>
        <ul>
          <li><a href="${mail}">${esc(cfg.email)}</a></li>
          ${waOn ? `<li><a data-wa href="#" hidden>WhatsApp</a></li>` : ""}
          <li><a href="${esc(cfg.instagramUrl)}" target="_blank" rel="noopener">Instagram</a></li>
        </ul>
      </div>
      <div>
        <h4>Policies</h4>
        <ul>
          <li><a href="privacy-policy.html">Privacy Policy</a></li>
          <li><a href="terms-and-conditions.html">Terms &amp; Conditions</a></li>
          <li><a href="shipping-and-delivery.html">Shipping &amp; Delivery</a></li>
          <li><a href="cancellation-returns-refund.html">Cancellation &amp; Refund</a></li>
          <li><a href="disclaimer.html">Disclaimer</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-note">
      <span>Worldwide delivery enquiries welcome. Availability, shipping charges and import requirements vary by destination; please contact us for confirmation.</span>
      <span>&copy; ${new Date().getFullYear()} ${esc(B)}. All rights reserved.</span>
    </div>
  </div>
</footer>
${waOn ? `<a class="wa-float" data-wa href="#" hidden aria-label="Chat with us on WhatsApp">${ico.wa}</a>` : ""}
<script src="assets/config.js"></script>
<script src="assets/main.js"></script>
</body>
</html>
`;
}

const pageHero = (eyebrow, h1, lead) => `<div class="page-hero"><div class="container"><span class="eyebrow">${eyebrow}</span><h1>${h1}</h1>${lead ? `<p>${lead}</p>` : ""}</div></div>`;

const INTL =
  "Worldwide delivery enquiries welcome. International orders are subject to destination availability, applicable import and customs requirements, shipping charges and confirmation by our team. Contact us with your country and postal code to check delivery options.";

/* ---------- HOME ---------- */
page({
  file: "index.html", key: "home",
  title: P,
  desc: "Organic moringa leaf powder by GORKHA'S FOOD. Explore the product, easy recipes and enquire about an order from India or worldwide.",
  body: `
<section class="hero" style="padding:0">
  <div class="container hero-grid">
    <div>
      <span class="eyebrow">${esc(cfg.tagline)}</span>
      <h1>${esc(P)}</h1>
      <p class="lead">A simple way to bring the goodness of moringa leaves into your everyday routine.</p>
      <p>Meet ${esc(B)}'s organic moringa powder, made from moringa leaves and carefully prepared for convenient everyday use. Explore the product, discover easy recipes and contact our team to enquire about an order.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="contact.html?type=order">Enquire Now</a>
        ${waBtn("Chat with us on WhatsApp")}
      </div>
      <p class="delivery-line">Enquiries welcome from India and worldwide. International delivery is subject to destination, shipping availability, customs requirements and applicable regulations.</p>
    </div>
    <div class="hero-img"><img src="assets/images/moringa-powder.jpg" width="1123" height="757" alt="A wooden bowl and spoon of fine green moringa leaf powder surrounded by fresh moringa leaves"></div>
  </div>
</section>

<section>
  <div class="narrow" style="text-align:center">
    <span class="eyebrow">Introducing moringa</span>
    <h2>A little green goodness, made easy</h2>
    <p style="font-size:1.15rem">Moringa leaves have long been used in food traditions in different parts of the world. Our moringa powder offers a convenient way to add this versatile leaf ingredient to drinks and everyday recipes. Stir it into a smoothie, mix it with lemon and water, or add a little to your favourite savoury dish.</p>
  </div>
</section>

<section class="bg-sand">
  <div class="container">
    <div class="section-head center"><span class="eyebrow">Why choose us</span><h2>Why choose ${esc(B)}?</h2></div>
    <div class="cards" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">
      <div class="card"><div class="icon">${ico.leaf}</div><h3>Organic-focused</h3><p>We offer organic moringa powder. Certification details are displayed clearly and linked to valid supporting documentation.</p></div>
      <div class="card"><div class="icon">${ico.target}</div><h3>One focused product</h3><p>Our website is dedicated to organic moringa powder, so you can find the product information you need without confusion.</p></div>
      <div class="card"><div class="icon">${ico.cup}</div><h3>Versatile in the kitchen</h3><p>Explore simple drink and food ideas in our recipe section.</p></div>
      <div class="card"><div class="icon">${ico.chat}</div><h3>Personal assistance</h3><p>Have a question or want to order? Contact our team by enquiry form, email${waOn ? " or WhatsApp" : ""}.</p></div>
      <div class="card"><div class="icon">${ico.globe}</div><h3>Worldwide enquiries</h3><p>Customers outside India can contact us to check delivery availability and destination-specific requirements.</p></div>
    </div>
  </div>
</section>

<section>
  <div class="container split">
    <div class="photo"><img src="assets/images/moringa-powder.jpg" width="1123" height="757" loading="lazy" alt="Organic moringa leaf powder in a wooden spoon" style="aspect-ratio:4/3;object-position:left center"></div>
    <div>
      <span class="eyebrow">Our product</span>
      <h2>Get to know our Organic Moringa Powder</h2>
      <p>Explore product details, available pack sizes, ingredient information, storage guidance and certification details. If you would like to purchase, send us an enquiry and our team will get back to you with current pricing and delivery information.</p>
      <div class="btn-row"><a class="btn btn-primary" href="product.html">View Product</a></div>
    </div>
  </div>
</section>

<section class="bg-green">
  <div class="narrow" style="text-align:center">
    <span class="eyebrow">Transparency</span>
    <h2>Clear information. Confidence in every enquiry.</h2>
    <p>We believe customers should be able to understand what they are buying. View the organic certification information and product details supplied by ${esc(B)}. The certificate name, number, certifying body, scope and validity are shown only after they have been checked against the current certificate.</p>
    <div class="btn-row" style="justify-content:center"><a class="btn btn-light" href="product.html#certification">View certification information</a></div>
  </div>
</section>

<section>
  <div class="container split">
    <div>
      <span class="eyebrow">Recipes</span>
      <h2>Make moringa part of your everyday recipes</h2>
      <p>From a refreshing lemon-moringa drink to a creamy banana smoothie, discover easy ways to use moringa powder at home.</p>
      <div class="btn-row"><a class="btn btn-outline" href="recipes.html">Explore Recipes</a></div>
    </div>
    <div class="cards" style="grid-template-columns:1fr 1fr">
      <div class="card"><h3>Lemon Moringa Refresher</h3><p>Light and zesty.</p></div>
      <div class="card"><h3>Banana Moringa Smoothie</h3><p>Creamy and fresh.</p></div>
      <div class="card"><h3>Ginger-Lime Moringa Drink</h3><p>Bright and aromatic.</p></div>
      <div class="card"><h3>Moringa Mint Cooler</h3><p>Cool and refreshing.</p></div>
    </div>
  </div>
</section>

<section style="padding-top:0">
  <div class="container">
    <div class="banner">
      <div>
        <h2>Looking for delivery outside India?</h2>
        <p>We welcome enquiries from customers around the world. Share your country, city and PIN/postal code with us. Our team will confirm whether delivery is available, along with shipping charges, estimated timelines, customs requirements and any applicable restrictions.</p>
      </div>
      <div class="btn-row"><a class="btn btn-light" href="contact.html?intl=1">Ask about international delivery</a></div>
    </div>
  </div>
</section>

<section class="bg-sand cta-final">
  <div class="narrow">
    <h2>Interested in trying Organic Moringa Powder by Gorkha?</h2>
    <p>Tell us the pack size and quantity you are interested in. Our team will contact you to help with the next steps.</p>
    <div class="btn-row"><a class="btn btn-primary" href="contact.html?type=order">Send an enquiry</a>${waBtn("Order on WhatsApp")}</div>
  </div>
</section>`
});

/* ---------- ABOUT ---------- */
page({
  file: "about.html", key: "about", title: "About Us",
  desc: "Learn about GORKHA'S FOOD: our focus on one organic moringa powder, our values and our commitment to clear, honest information.",
  h1Block: pageHero("About us", `About ${esc(B)}`, `At ${esc(B)}, our focus is simple: organic moringa powder and clear, helpful product information. We want customers to understand the product, know how to use it and feel comfortable reaching out to us before placing an order.`),
  body: `
<section>
  <div class="container split">
    <div>
      <h2>Our story</h2>
      <p>${esc(B)} was created with an interest in bringing a carefully presented moringa leaf product to customers who value simple ingredients and practical everyday food choices. We are building our brand around one focused product — Organic Moringa Powder by Gorkha — and a straightforward customer experience.</p>
      <p>Our website is designed to make product information accessible, explain how customers can use moringa powder and provide a direct way to speak with our team. We believe trust begins with honest information and responsive service.</p>
      <h2 style="margin-top:2rem">Our mission</h2>
      <p>Our mission is to make our organic moringa powder easy to discover, understand and enquire about, while communicating product and certification information responsibly.</p>
    </div>
    <div class="photo"><img src="assets/images/moringa-powder.jpg" width="1123" height="757" alt="Fresh moringa leaves and moringa powder on a rustic wooden table"></div>
  </div>
</section>
<section class="bg-sand">
  <div class="container">
    <div class="section-head center"><span class="eyebrow">What guides us</span><h2>Our values</h2></div>
    <div class="cards">
      <div class="card"><h3>Transparency</h3><p>Share clear product, ingredient, certification and business information.</p></div>
      <div class="card"><h3>Care</h3><p>Respond to customer questions and order enquiries thoughtfully.</p></div>
      <div class="card"><h3>Simplicity</h3><p>Keep the product range and ordering process easy to understand.</p></div>
      <div class="card"><h3>Responsibility</h3><p>Make only claims that can be supported by valid documentation and applicable regulations.</p></div>
    </div>
  </div>
</section>
<section>
  <div class="narrow">
    <h2>Our commitment to customers</h2>
    <p>We aim to provide clear answers about pack sizes, product details, availability and delivery. Before an order is confirmed, our team will share the applicable price, shipping cost, delivery estimate and other relevant terms.</p>
    <p><strong>Thank you for getting to know ${esc(B)}. We look forward to hearing from you.</strong></p>
    <div class="btn-row"><a class="btn btn-primary" href="contact.html">Contact us</a><a class="btn btn-outline" href="product.html">Our product</a></div>
  </div>
</section>`
});

/* ---------- PRODUCT ---------- */
const pending = (v, text) => (v ? esc(v) : `<span class="pending">${text}</span>`);
const c = cfg.certification, pi = cfg.productInfo;
page({
  file: "product.html", key: "product", title: "Our Product – Organic Moringa Powder",
  desc: "Organic Moringa Powder by Gorkha: moringa leaf powder in 100 g and 200 g packs for drinks, smoothies and everyday recipes. Enquire for price and availability.",
  h1Block: pageHero("Our product", esc(P), "A convenient moringa leaf powder for drinks, smoothies and everyday recipes."),
  body: `
<section>
  <div class="container split">
    <div class="photo"><img src="assets/images/moringa-powder.jpg" width="1123" height="757" alt="Organic moringa leaf powder in a wooden bowl with fresh moringa leaves"></div>
    <div>
      <h2>Product description</h2>
      <p>Our Organic Moringa Powder is made from moringa leaves (<em>Moringa oleifera</em>). Its fine powder format makes it easy to mix into water, smoothies and a variety of home recipes. Use it in small amounts according to your preference and the product label.</p>
      <h3>Available pack sizes</h3>
      <div class="pack-grid">
        ${cfg.packSizes.map((s) => `<div class="pack"><strong>${esc(s)}</strong><span>Enquire for current price and availability</span></div>`).join("")}
      </div>
      <span class="price-note">Enquire for Price</span>
    </div>
  </div>
</section>

<section class="bg-sand">
  <div class="container split" style="align-items:start">
    <div>
      <h2>How to use</h2>
      <ol class="steps">
        <li>Add a small amount to a smoothie or juice and blend well.</li>
        <li>Mix into water with lemon or another flavouring of your choice.</li>
        <li>Stir into suitable savoury recipes such as soups, dips or sauces.</li>
        <li>Follow the serving guidance and storage instructions on the approved product label.</li>
      </ol>
      <h2 style="margin-top:2rem">Storage</h2>
      <p>Store the product as directed on its packaging. Keep the pack tightly closed and away from moisture, direct sunlight and heat. Follow the label's best-before date and storage instructions.</p>
    </div>
    <div>
      <h2>Product information</h2>
      <table class="info-table">
        <tr><th scope="row">Botanical name</th><td><em>Moringa oleifera</em></td></tr>
        <tr><th scope="row">Product form</th><td>Leaf powder</td></tr>
        <tr><th scope="row">Net quantity</th><td>${esc(cfg.packSizes.join(" / "))}</td></tr>
        <tr><th scope="row">Ingredients</th><td>${pi.ingredients ? esc(pi.ingredients) : "As stated on the approved product label"}</td></tr>
        <tr><th scope="row">Country of origin</th><td>${pending(pi.countryOfOrigin, "Shown on the product label")}</td></tr>
        <tr><th scope="row">Marketed by</th><td>${pi.marketer ? esc(pi.marketer) : esc(B)}</td></tr>
        ${pi.fssai ? `<tr><th scope="row">FSSAI licence no.</th><td>${esc(pi.fssai)}</td></tr>` : ""}
        <tr><th scope="row">Batch / packed-on / best-before</th><td>As printed on the pack</td></tr>
      </table>
    </div>
  </div>
</section>

<section id="certification">
  <div class="narrow">
    <span class="eyebrow">Organic certification</span>
    <h2>Certification details</h2>
    <div class="cert-box">
      ${c.statement ? `<p><strong>${esc(c.statement)}</strong></p>` : `<p><strong>${esc(B)} offers organic moringa powder.</strong> Certification claims apply only to the product and scope covered by the valid certificate.</p>`}
      <table class="info-table">
        <tr><th scope="row">Certifying body</th><td>${pending(c.body, "Available on request")}</td></tr>
        <tr><th scope="row">Scheme / standard</th><td>${pending(c.scheme, "Available on request")}</td></tr>
        <tr><th scope="row">Certificate number</th><td>${pending(c.number, "Available on request")}</td></tr>
        <tr><th scope="row">Validity period</th><td>${pending(c.validity, "Available on request")}</td></tr>
        <tr><th scope="row">Certified scope</th><td>${pending(c.scope, "Available on request")}</td></tr>
      </table>
      <p style="margin:1rem 0 0">${c.verifyUrl ? `<a href="${esc(c.verifyUrl)}" target="_blank" rel="noopener">Verify the certificate</a>` : `To receive a copy of our organic certificate, <a href="contact.html">contact our team</a>.`}</p>
    </div>
  </div>
</section>

<section class="bg-sand cta-final">
  <div class="narrow">
    <h2>Interested in this product?</h2>
    <p>Select your preferred pack size and quantity, then send us an enquiry. Our team will contact you to confirm price, availability and delivery details.</p>
    <div class="btn-row"><a class="btn btn-primary" href="contact.html?type=order">Enquire about this product</a>${waBtn("Order on WhatsApp")}</div>
    <p style="margin-top:1.5rem;font-size:.9rem;color:var(--muted)">${INTL}</p>
  </div>
</section>`
});

/* ---------- RECIPES ---------- */
const recipes = [
  {
    t: "Lemon Moringa Refresher",
    ing: ["1 glass of chilled or room-temperature water", "A small amount of moringa powder, starting with ¼ teaspoon", "½ lemon, juiced", "Honey or another sweetener, optional", "Ice, optional"],
    m: "Add the moringa powder to a small amount of water and whisk or shake until smooth. Add the remaining water and lemon juice. Sweeten if desired, add ice and stir. Serve immediately.",
    tip: "Adjust the lemon and sweetener to taste. If the powder does not dissolve fully, shake again before drinking."
  },
  {
    t: "Banana Moringa Smoothie",
    ing: ["1 ripe banana", "1 glass of milk or an unsweetened plant-based alternative", "A small amount of moringa powder, starting with ¼ teaspoon", "2–3 ice cubes", "Optional dates or honey"],
    m: "Add all ingredients to a blender. Blend until creamy and smooth. Taste and adjust the sweetness or liquid consistency. Serve fresh.",
    tip: "Banana gives the smoothie natural sweetness and helps balance the earthy flavour of moringa."
  },
  {
    t: "Ginger-Lime Moringa Drink",
    ing: ["1 glass of water", "A small amount of moringa powder, starting with ¼ teaspoon", "A little freshly grated ginger or a thin ginger slice", "½ lime, juiced", "Optional honey"],
    m: "Mix the moringa powder with a little water until smooth. Add the remaining water, ginger and lime juice. Stir or shake well. Let it stand briefly for the ginger flavour to infuse, then stir again and serve. Strain if preferred.",
    tip: "Use ginger sparingly at first, then adjust to your taste."
  },
  {
    t: "Moringa Mint Cooler",
    ing: ["1 glass of chilled water", "A small amount of moringa powder, starting with ¼ teaspoon", "4–5 fresh mint leaves", "½ lemon or lime, juiced", "Optional honey", "Ice"],
    m: "Lightly crush the mint leaves. Mix moringa powder with a little water until smooth, then add the remaining chilled water, citrus juice and mint. Sweeten if desired. Add ice and serve.",
    tip: "Garnish with a mint sprig or citrus slice."
  }
];
page({
  file: "recipes.html", key: "recipes", title: "Moringa Recipes",
  desc: "Four easy moringa powder drink recipes: lemon refresher, banana smoothie, ginger-lime drink and mint cooler.",
  h1Block: pageHero("Recipes", "Moringa recipes", "Looking for simple ways to use moringa powder? Try these easy drink ideas at home. Adjust flavours to your taste and follow the serving guidance on your product label. These are recipe suggestions, not medical or treatment advice."),
  body: `
<section>
  <div class="container">
    <div class="recipes">
      ${recipes.map((r, i) => `
      <article class="recipe">
        <div class="recipe-top"><span class="num">${i + 1}</span><h2>${esc(r.t)}</h2></div>
        <div class="recipe-body">
          <h3>Ingredients (1 serving)</h3>
          <ul>${r.ing.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          <h3>Method</h3>
          <p>${esc(r.m)}</p>
          <p class="tip"><strong>Tip:</strong> ${esc(r.tip)}</p>
        </div>
      </article>`).join("")}
    </div>
    <div class="note" style="margin-top:2.5rem">
      <strong>Recipe disclaimer:</strong> Recipes are general food ideas. Individual preferences and dietary needs vary. Check the product label for ingredient, serving and allergen information. If you have a health condition, are pregnant or breastfeeding, take medication, or have questions about whether moringa is suitable for you, seek advice from a qualified healthcare professional.
    </div>
    <div class="btn-row" style="justify-content:center;margin-top:2rem"><a class="btn btn-primary" href="contact.html?type=order">Enquire about moringa powder</a></div>
  </div>
</section>`
});

/* ---------- FAQ ---------- */
const faqs = [
  ["What is moringa powder?", "Moringa powder is made from dried moringa leaves (<em>Moringa oleifera</em>) that are ground into a fine powder."],
  ["Is your moringa powder certified organic?", `${esc(B)} offers organic moringa powder. Please refer to the <a href="product.html#certification">certification details</a> and supporting documents displayed on this website. Certification claims apply only to the product and scope covered by the valid certificate.`],
  ["What pack sizes are available?", "The planned pack sizes are 100 g and 200 g. Please contact us to confirm current availability."],
  ["How can I use moringa powder?", "You can mix it into water, smoothies and suitable food recipes. Start with the serving guidance on the product label. See our <a href=\"recipes.html\">recipes</a> for ideas."],
  ["How should I store it?", "Follow the storage instructions printed on the pack. Generally, keep the pack sealed and protected from moisture, heat and direct sunlight."],
  ["How can I place an order?", `Submit the <a href="contact.html">website enquiry form</a>, <a href="${mail}">email us</a>${waOn ? " or contact us on WhatsApp" : ""}. Our team will get back to you to confirm the details.`],
  ["Do you offer worldwide delivery?", "We welcome enquiries from customers worldwide. Delivery depends on the destination, shipping availability, import rules, customs requirements and product eligibility. Contact us with your full destination details for confirmation."],
  ["How much does delivery cost?", "Shipping charges depend on the destination, parcel weight, shipping method and any applicable duties or taxes. We will confirm the charges before you approve the order."],
  ["How long will delivery take?", "Delivery estimates vary by destination and shipping provider. Our team will share an estimated timeline when confirming your enquiry."],
  ["Can I order in bulk?", "Please contact us with the quantity and destination. Our team will review the request and confirm whether we can fulfil it."],
  ["Can I pay online through the website?", "Online payment is not available on the website at this stage. Our team will explain the available payment and order-confirmation process directly."]
];
page({
  file: "faqs.html", key: "faqs", title: "FAQs",
  desc: "Answers about Organic Moringa Powder by Gorkha: certification, pack sizes, usage, storage, ordering and worldwide delivery.",
  h1Block: pageHero("Help", "Frequently asked questions", ""),
  body: `
<section>
  <div class="narrow">
    ${faqs.map(([q, a]) => `<details class="faq"><summary>${q}</summary><div class="answer"><p>${a}</p></div></details>`).join("\n    ")}
    <p style="margin-top:2rem">Can't find your answer? <a href="contact.html">Get in touch</a> and we'll be happy to help.</p>
  </div>
</section>`
});

/* ---------- CONTACT ---------- */
const field = (label, name, type, { req = false, hint = "", attrs = "", orderReq = false, full = false, placeholder = "" } = {}) => `
<div class="field${full ? " full" : ""}">
  <label for="f-${name}">${label}${req || orderReq ? ' <span class="req" aria-hidden="true">*</span>' : ""}</label>
  <input id="f-${name}" name="${name}" type="${type}" ${req ? "required" : ""} ${orderReq ? "required data-order-required" : ""} ${placeholder ? `placeholder="${placeholder}"` : ""} ${attrs}>
  ${hint ? `<div class="hint">${hint}</div>` : ""}
  <div class="error" role="alert"></div>
</div>`;

page({
  file: "contact.html", key: "contact", title: "Contact Us & Enquiry",
  desc: "Send an enquiry about Organic Moringa Powder by Gorkha: ask for pricing, check delivery to your country or ask a question.",
  h1Block: pageHero("Contact us", "We'd love to hear from you", "Have a question about Organic Moringa Powder by Gorkha, want to request a price, or need to check delivery to your country? Send us a message. Share a few details and our team will get back to you."),
  body: `
<section>
  <div class="container contact-grid">
    <aside>
      <h2>Get in touch</h2>
      <ul class="contact-list">
        <li>${ico.pin}<div><strong>${esc(B)}</strong><small>${esc(P)}</small></div></li>
        <li>${ico.mail}<div><a href="${mail}">${esc(cfg.email)}</a><small>Email us</small></div></li>
        ${waOn ? `<li>${ico.wa}<div><a data-wa href="#" hidden>Chat on WhatsApp</a><small>Opens WhatsApp with an editable message</small></div></li>` : ""}
        ${cfg.phone ? `<li>${ico.phone}<div>${esc(cfg.phone)}<small>Phone</small></div></li>` : ""}
        <li>${ico.insta}<div><a href="${esc(cfg.instagramUrl)}" target="_blank" rel="noopener">@organicmoringapowderbygorkha</a><small>Follow us on Instagram</small></div></li>
        ${cfg.hours ? `<li>${ico.clock}<div>${esc(cfg.hours)}<small>Business hours / response window</small></div></li>` : ""}
        ${cfg.address ? `<li>${ico.pin}<div>${esc(cfg.address)}<small>Business address</small></div></li>` : ""}
      </ul>
      <div class="note">${INTL}</div>
      <div class="btn-row"><a class="btn btn-outline btn-sm" href="${mail}">Email us</a>${waBtn("Chat on WhatsApp", "btn btn-wa btn-sm")}</div>
    </aside>

    <div class="form-card">
      <h2 style="font-size:1.6rem">Send an enquiry</h2>
      <form id="enquiry-form" novalidate>
        <div class="form-grid">
          <div class="field full">
            <label for="f-enquiryType">Enquiry type <span class="req" aria-hidden="true">*</span></label>
            <select id="f-enquiryType" name="enquiryType" required>
              <option>Order enquiry</option>
              <option>Product question</option>
              <option>General enquiry</option>
            </select>
          </div>
          ${field("Full name", "name", "text", { req: true, attrs: 'autocomplete="name"' })}
          ${field("Email address", "email", "email", { req: true, attrs: 'autocomplete="email"' })}
          ${field("Mobile number", "mobile", "tel", { req: true, hint: "Include country code, e.g. +91 98765 43210", attrs: 'autocomplete="tel"' })}
          ${field("WhatsApp number", "whatsapp", "tel", { hint: "Only if different from mobile number" })}
          <div class="field">
            <label for="f-contactMethod">Preferred contact method <span class="req" aria-hidden="true">*</span></label>
            <select id="f-contactMethod" name="contactMethod" required>
              <option value="">Select…</option><option>WhatsApp</option><option>Phone call</option><option>Email</option>
            </select>
            <div class="error" role="alert"></div>
          </div>
          ${field("Best time to contact me", "bestTime", "text", { placeholder: "e.g. Weekdays after 5 pm (IST)" })}
          ${field("Product", "product", "text", { req: true, attrs: `value="${esc(P)}" readonly` })}

          <div id="order-fields" class="order-fields form-grid full" style="grid-column:1/-1">
            <div class="field">
              <label for="f-packSize">Pack size <span class="req" aria-hidden="true">*</span></label>
              <select id="f-packSize" name="packSize" required data-order-required>
                <option value="">Select…</option>
                ${cfg.packSizes.map((s) => `<option>${esc(s)}</option>`).join("")}
                <option>Other or bulk enquiry</option>
              </select>
              <div class="error" role="alert"></div>
            </div>
            ${field("Quantity (number of packs)", "quantity", "number", { orderReq: true, attrs: 'min="1" step="1" inputmode="numeric"' })}
            ${field("Country", "country", "text", { orderReq: true, hint: "Destination country", attrs: 'autocomplete="country-name"' })}
            ${field("City", "city", "text", { orderReq: true, attrs: 'autocomplete="address-level2"' })}
            ${field("Delivery address", "address", "text", { orderReq: true, full: true, attrs: 'autocomplete="street-address"' })}
            ${field("State / Province", "state", "text", { hint: "Where applicable", attrs: 'autocomplete="address-level1"' })}
            ${field("PIN / Postal code", "postal", "text", { hint: "Where applicable", attrs: 'autocomplete="postal-code"' })}
          </div>

          <div class="field full">
            <label for="f-message">Message</label>
            <textarea id="f-message" name="message" placeholder="Additional questions or delivery instructions"></textarea>
          </div>
          <div class="hp" aria-hidden="true"><label>Leave this empty<input type="text" name="_honey" tabindex="-1" autocomplete="off"></label></div>
          <div class="field full">
            <label class="consent"><input type="checkbox" name="consent" required> <span>I agree to be contacted about this enquiry and I have read the <a href="privacy-policy.html" target="_blank">Privacy Policy</a>. <span class="req">*</span></span></label>
            <div class="error" role="alert"></div>
          </div>
        </div>
        <div class="btn-row">
          <button class="btn btn-primary" type="submit">Send an enquiry</button>
          ${waOn ? `<button class="btn btn-wa" type="button" id="wa-from-form">${ico.wa.replace("<svg", '<svg width="18" height="18"')} Continue on WhatsApp</button>` : ""}
        </div>
        <div id="form-status" class="form-status" role="status" aria-live="polite"></div>
        <p class="privacy-mini">We use your details only to respond to your enquiry. Please do not share card numbers, bank details or passwords — we never ask for these. Online payment is not available on this website.</p>
      </form>
    </div>
  </div>
</section>`
});

/* ---------- LEGAL ---------- */
const updated = "Last updated: 30 November 2026";
const legal = (file, title, desc, inner) =>
  page({
    file, key: "legal", title, desc,
    h1Block: pageHero("Legal", esc(title), ""),
    body: `<section><div class="narrow legal"><p class="updated">${updated}</p>${inner}</div></section>`
  });

legal("privacy-policy.html", "Privacy Policy", "How GORKHA'S FOOD collects, uses and protects information submitted through its website.", `
<p>${esc(B)} ("we", "us") respects your privacy. This policy explains what information we collect through this website, why we collect it and how it is used.</p>
<h2>Information we collect</h2>
<p>When you submit the enquiry form, we collect the details you provide: your name, email address, mobile/WhatsApp number, preferred contact method, product, pack size, quantity, delivery address (country, city, state/province, postal code) and any message you write. We do not collect card numbers, bank details, passwords or other payment credentials.</p>
<h2>Why we collect it</h2>
<p>We use this information only to respond to your enquiry, confirm availability, pricing and delivery feasibility, and follow up about your request.</p>
<h2>How it is stored and who can access it</h2>
<p>Enquiries are sent to our business email inbox and are accessible only to authorised members of our team. We do not sell your personal information. We may share delivery details with shipping or logistics partners only where needed to fulfil a confirmed order.</p>
<h2>Retention</h2>
<p>We keep enquiry information only for as long as needed to handle your enquiry and any resulting order, and as required by applicable law, after which it is deleted.</p>
<h2>Third-party services</h2>
<p>Enquiry submissions are transmitted through a third-party form-handling service so that they can be delivered to our inbox. This site loads fonts from Google Fonts. Links to WhatsApp and Instagram take you to those services, which have their own privacy policies.</p>
<h2>Your rights</h2>
<p>Subject to applicable law, you may ask us to access, correct or delete the personal information we hold about you. Email us at <a href="${mail}">${esc(cfg.email)}</a>.</p>
<h2>Contact</h2>
<p>${esc(B)} — <a href="${mail}">${esc(cfg.email)}</a></p>`);

legal("terms-and-conditions.html", "Terms & Conditions", "Terms for using the GORKHA'S FOOD website and making product enquiries.", `
<h2>Use of this website</h2>
<p>This website provides information about ${esc(P)} and lets you send enquiries to ${esc(B)}. By using it you agree to these terms.</p>
<h2>Enquiries, not orders</h2>
<p>This website does not offer online payment, a shopping cart or automatic checkout. Submitting an enquiry is a request for information and does not create a binding order. An order is confirmed only after our team has confirmed availability, price, shipping charges, delivery estimate and payment arrangements with you directly.</p>
<h2>Product information</h2>
<p>We aim to keep product information accurate. The product label on your pack is the authoritative source for ingredients, storage, serving guidance and best-before date. Pack sizes and availability may change.</p>
<h2>Pricing</h2>
<p>Prices are confirmed individually at the time of enquiry and may vary by destination, taxes and shipping.</p>
<h2>Limitation of liability</h2>
<p>To the extent permitted by law, ${esc(B)} is not liable for losses arising from reliance on general website content or from delays outside our reasonable control, including carrier or customs delays.</p>
<h2>Changes</h2>
<p>We may update these terms from time to time. The latest version will always be shown on this page.</p>
<h2>Contact</h2>
<p><a href="${mail}">${esc(cfg.email)}</a></p>`);

legal("shipping-and-delivery.html", "Shipping & Delivery Policy", "Domestic and international delivery information for GORKHA'S FOOD orders.", `
<h2>Domestic delivery (India)</h2>
<p>Delivery within India is arranged after your enquiry is confirmed. Our team will confirm availability for your location, the shipping charge and an estimated delivery time before you approve the order.</p>
<h2>International delivery</h2>
<p>${INTL}</p>
<p>We cannot guarantee that every country can be served. Delivery depends on the destination country's import rules, product classification, food import requirements, customs clearance, carrier availability, shipping cost and applicable export documentation.</p>
<h2>Shipping charges, duties and taxes</h2>
<p>Shipping charges depend on the destination, parcel weight and shipping method. Import duties, customs fees and taxes may apply for international orders; we will explain who is responsible for these before the order is confirmed.</p>
<h2>Delivery times</h2>
<p>Any delivery estimate is an estimate only. Transit times can be affected by customs, carrier schedules, weather and other factors outside our control.</p>
<h2>Questions</h2>
<p>Contact us at <a href="${mail}">${esc(cfg.email)}</a> with your country, city and postal code.</p>`);

legal("cancellation-returns-refund.html", "Cancellation, Returns & Refund Policy", "Cancellation, returns and refund information for GORKHA'S FOOD orders.", `
<h2>Cancellation</h2>
<p>Because orders are confirmed individually with our team, please contact us as soon as possible if you wish to cancel. Orders that have not yet been dispatched can normally be cancelled.</p>
<h2>Damaged or incorrect items</h2>
<p>If your product arrives damaged or is not what you ordered, please email us at <a href="${mail}">${esc(cfg.email)}</a> promptly with your enquiry reference, a description of the problem and clear photographs of the product and packaging. We will review the case and arrange an appropriate resolution.</p>
<h2>Returns</h2>
<p>As a food product, opened or used items cannot be returned for hygiene and safety reasons, except where required by applicable law.</p>
<h2>Refunds</h2>
<p>Where a refund is approved, it will be made using the payment method agreed during order confirmation. The timeline depends on that payment method.</p>
<p>This policy does not affect any rights you may have under applicable consumer law.</p>`);

legal("disclaimer.html", "Disclaimer", "Food-use and product information disclaimer for GORKHA'S FOOD.", `
<h2>Food-use information</h2>
<p>${esc(P)} is a food product. Information and recipes on this website are general food ideas and are not medical advice. Always follow the serving guidance, storage instructions and allergen information printed on the product label.</p>
<h2>No medical claims</h2>
<p>We do not claim that moringa treats, cures or prevents any disease. If you have a health condition, are pregnant or breastfeeding, take medication, or are unsure whether moringa is suitable for you, please seek advice from a qualified healthcare professional.</p>
<h2>Certification</h2>
<p>Organic certification claims apply only to the product and scope covered by the valid certificate. Details are provided on the <a href="product.html#certification">product page</a>.</p>
<h2>Images</h2>
<p>Images on this website are for illustration. The product label and packaging you receive are authoritative.</p>`);

/* ---------- write files ---------- */
for (const p of pages) writeFileSync(new URL(p.file, OUT), layout(p));

const pub = {
  email: cfg.email, whatsappNumber: cfg.whatsappNumber, formEndpoint: cfg.formEndpoint
};
mkdirSync(new URL("assets/", OUT), { recursive: true });
writeFileSync(new URL("assets/config.js", OUT), `window.GORKHA = ${JSON.stringify(pub)};\n`);
writeFileSync(new URL("assets/favicon.svg", OUT), ico.logo.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" '));

if (cfg.siteUrl) {
  const base = cfg.siteUrl.replace(/\/$/, "");
  writeFileSync(new URL("sitemap.xml", OUT), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${base}/${p.file === "index.html" ? "" : p.file}</loc></url>`).join("\n")}\n</urlset>\n`);
  writeFileSync(new URL("robots.txt", OUT), `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`);
} else {
  writeFileSync(new URL("robots.txt", OUT), `User-agent: *\nAllow: /\n`);
}
console.log(`Built ${pages.length} pages into site/`);
