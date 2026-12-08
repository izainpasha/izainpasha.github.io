// All page content lives here. Edit this file to update the site.

export const profile = {
  name: "Syed Zain Pasha",
  shortName: "Zain Pasha",
  initials: "ZP",
  location: "Karachi, Pakistan",
  email: "syedzain1999@gmail.com",
  cv: "/Syed_Zain_Pasha_CV.pdf", // put the PDF in /public
  linkedin: "https://www.linkedin.com/in/izainpasha/",
  github: "https://github.com/izainpasha",
};

export const nav = [
  { id: "work", label: "work" },
  { id: "services", label: "services" },
  { id: "log", label: "log" },
  { id: "stack", label: "stack" },
];

export const proof = [
  { value: 300, suffix: "+", label: "Shopify & eCommerce projects delivered" },
  { value: 5, suffix: "+", label: "Years building commerce" },
  { value: 6, suffix: "", label: "Custom Shopify apps built" },
  { value: 4, suffix: "", label: "Platforms: Shopify, WordPress, Webflow, React" },
  { value: 25, suffix: "%", label: "Of clients come back" },
];

// Printed by the hero terminal as the answer to `cat about.txt`.
export const manifesto =
  "I started in 2021 as a junior developer fixing Liquid templates. Today I take projects from the first brief to launch, and I write the hard parts myself: a cart that sells subscriptions, an app-proxy bridge for first-order gifts, a gang-sheet editor that prints at 300 DPI.";

export const services = [
  {
    icon: "theme",
    file: "sections/hero.liquid",
    code: "{% schema %}\n{ \"name\": \"Hero\",\n  \"settings\": [ ... ],\n  \"blocks\": [{ \"type\": \"@app\" }] }\n{% endschema %}",
    title: "Custom Shopify themes",
    body: "Online Store 2.0 themes coded from scratch. Sections, blocks and metafields let you edit every page without a developer.",
  },
  {
    icon: "app",
    file: "app/routes/app._index.jsx",
    code: "const { admin } =\n  await authenticate.admin(request);\nconst res = await admin.graphql(\n  `query { shop { name } }`);\nreturn json(await res.json());",
    title: "Shopify apps",
    body: "Embedded apps with Remix, Polaris and App Bridge. They connect to the Admin and Storefront APIs, webhooks and third-party services.",
  },
  {
    icon: "web",
    file: "functions.php",
    code: "add_action('wp_enqueue_scripts',\n  function () {\n    wp_enqueue_style('child-theme',\n      get_stylesheet_uri());\n  });",
    title: "WordPress & Webflow sites",
    body: "Marketing sites and rebuilds in WordPress (Elementor, Divi, custom themes) and Webflow, built so you can edit them without breaking the layout.",
  },
  {
    icon: "code",
    file: "src/App.jsx",
    code: "export default function App() {\n  const products = useProducts();\n  return (\n    <Grid items={products} />\n  );\n}",
    title: "React & custom PHP",
    body: "React and Vite front ends, Node and custom PHP back ends, and REST or GraphQL integrations for anything a page builder can't do.",
  },
  {
    icon: "design",
    file: "styles.css",
    code: ".hero h1 {\n  font-size: clamp(2.5rem, 6vw, 5rem);\n  line-height: 1;\n  text-wrap: balance;\n}",
    title: "Design to build",
    body: "Figma and Adobe XD files built into pixel-perfect, responsive, mobile-first stores and sites, tested across browsers and devices.",
  },
  {
    icon: "speed",
    file: "layout/theme.liquid",
    code: "<link rel=\"preload\" as=\"image\"\n  href=\"{{ hero | image_url:\n    width: 1600 }}\"\n  fetchpriority=\"high\">",
    title: "Speed & conversion",
    body: "Core Web Vitals and Lighthouse work, plus conversion-rate fixes on product pages, collections and the cart.",
  },
  {
    icon: "team",
    file: "release-checklist.md",
    code: "- [x] Code review approved\n- [x] QA on iOS, Android, desktop\n- [x] Live theme duplicated\n- [ ] Publish at 10:00",
    title: "Delivery you can plan around",
    body: "You get a written scope, regular updates, tested releases and a rollback plan, so your launch date holds.",
  },
];

// Featured case studies, written from each project's notes in Dev Work.
// `image` lives in /public/work. Without one, the card shows a branded text tile.
export const work = [
  {
    name: "Quatréa",
    meta: "Concept site · Fragrance · 2026",
    title: "Quatréa — four perfumes, one for each season, told through scroll",
    brief: "Show what a fragrance site can feel like when the product never leaves the screen: four seasonal perfumes on one continuous 3D stage.",
    built: "One Three.js canvas stays mounted across every page, so the four glass bottles (real-time refraction, a liquid fill level, a cap for each season) glide between layouts. GSAP ScrollTrigger runs pinned season chapters, a horizontal collection, a notes pyramid where the bottle evaporates, and a scent-finder quiz the 3D scene reacts to.",
    result: "Live in two editions from one codebase. The standard edition detects the GPU and lowers quality when frames drop, and an Ultra edition runs at full fidelity on high-end machines.",
    tags: ["Three.js", "React Three Fiber", "GSAP ScrollTrigger", "GLSL", "Lenis"],
    link: { href: "https://izainpasha.github.io/quatrea/", label: "Open the live site", external: true },
    image: "/work/quatrea.webp",
  },
  {
    name: "Gang Sheet Builder",
    meta: "Shopify app · DTF printing · 2026",
    title: "Gang Sheet Builder — print-ready DTF sheets from the product page",
    brief: "Let print shops sell DTF gang sheets without emailing files back and forth: customers upload artwork, size it and order, and production gets a file it can print.",
    built: "An embedded React Router app with a Konva editor in a theme app block. Designs auto-nest onto the shortest sheet that fits, with background removal, crop, curved text, low-resolution warnings and Canva import. When an order is paid, a background worker renders a print-ready PDF and a 300 DPI PNG, and admin extensions put the files on the order page.",
    result: "Deployed with Mad Monkey Transfers as the first client, plus a vinyl-banner builder priced from their spec. The App Store listing and reviewer steps are ready for submission.",
    tags: ["React Router", "Konva", "Polaris", "Prisma", "Admin extensions"],
    link: { href: "https://gangsheet.beecreativeapps.com", label: "See the app", external: true },
    image: "/work/gangsheet.webp",
  },
  {
    name: "Bella Vista",
    meta: "Website · Riding club · 2026",
    title: "Bella Vista — a private riding club, walked in 3D",
    brief: "Give a private equestrian club a site that feels like visiting the estate, not another stable-yard template, and makes booking a visit the one clear action.",
    built: "React and Vite, planned from a study of polo and riding-club sites. A Three.js estate plan, drawn as contour lines, carries the scrollytelling: the camera walks from the stable yard to the arenas, paddocks, woodland track and clubhouse as you scroll. GSAP and Lenis run the reveals, a day-in-the-yard timeline, horse portraits and membership written as invitations.",
    result: "Built and deployed to Cloudflare Pages for review, with every placeholder marked for the club's real figures, photos and dates.",
    tags: ["Three.js", "GSAP ScrollTrigger", "React", "Lenis", "Cloudflare Pages"],
    link: { href: "https://bella-vista-saddle-club.pages.dev", label: "Open the live site", external: true },
    image: "/work/bellavista.webp",
  },
  {
    name: "Villa Luxa",
    meta: "Homepage concepts · Boutique hotel · 2026",
    title: "Villa Luxa — two homepage directions for a hotel in Sintra",
    brief: "Give a four-room boutique hotel two clear options for its new homepage: one led by atmosphere, one led by getting the booking.",
    built: "Salão is the evening option: forest green and gilt, Bodoni Moda, and a hero film. Azulejo is the daylight one: cobalt and ochre, an original tile pattern, a booking card above the fold and a room chooser. Both share a booking panel with dates, guests, rooms, extras and a live total, plus GSAP SplitText reveals and Lenis scrolling.",
    result: "Both concepts are live for the owner to compare. Booking requests go to WhatsApp for now, and a Stripe Checkout path is ready to switch on.",
    tags: ["HTML", "CSS", "JavaScript", "GSAP", "Booking flow"],
    link: { href: "https://izainpasha.github.io/villaluxa-redesign/", label: "Compare both concepts", external: true },
    image: "/work/villaluxa.webp",
  },
  {
    name: "Chazoku",
    meta: "Subscriptions · Matcha · 2026",
    title: "Chazoku — matcha subscriptions with a first-order gift",
    brief: "Launch monthly and 90-day matcha subscriptions with an intro gift that only first-time subscribers get.",
    built: "Twelve Recharge selling plans across six products, a Node app-proxy bridge that checks gift eligibility, and a Shopify Flow that tags customers after their first subscription order.",
    result: "Subscription and gift add to the cart as one bundle. All plans show in checkout and in the Recharge customer portal.",
    tags: ["Recharge", "App Proxy", "Shopify Flow", "Liquid", "Node.js"],
    link: { href: "https://chazoku.com", label: "Visit chazoku.com", external: true },
    image: "/work/chazoku.webp",
  },
  {
    name: "Reactistan",
    meta: "Custom theme · Lifestyle & gifts · 2026",
    title: "Reactistan — a truck-art brand store",
    brief: "Give a Pakistani truck-art mug brand a store that feels as loud, colourful and nostalgic as its products.",
    built: "A custom Beecreative theme on Dawn: a truck-art visual system with patterned borders, bold display type, Urdu lettering and a retro-TV video block, plus product, story and contact pages.",
    result: "Live at reactistan.com, with the brand's look carried through every page while staying editable from the theme editor.",
    tags: ["Liquid", "Dawn", "Custom sections", "CSS", "Brand design"],
    link: { href: "https://www.reactistan.com", label: "Visit reactistan.com", external: true },
    image: "/work/reactistan.webp",
  },
  {
    name: "Bee Pre Order",
    meta: "Public Shopify app · Bee Creative · 2026",
    title: "Bee Pre Order — app, website and demo store",
    brief: "Let merchants sell before stock arrives, take a deposit or full payment, and alert customers when items are back.",
    built: "The embedded app (React Router template, Polaris, a theme app embed for the storefront) and its marketing website, docs and live demo store. Built against Shopify's App Store and Built for Shopify requirements.",
    result: "App Store listing, review instructions and public docs are ready, with every listed feature working in the demo store.",
    tags: ["React Router", "Polaris", "App embed", "Admin API", "Prisma"],
    link: { href: "https://bpo.beecreative.pk", label: "See the app site", external: true },
    image: "/work/beepreorder.webp",
  },
  {
    name: "Used Conex",
    meta: "Migration · Shipping containers · 2026",
    title: "Used Conex — WordPress to Shopify, built from Figma",
    brief: "Move a container sales and rental business off WordPress without losing its pages or search rankings.",
    built: "Every page rebuilt from Figma on Dawn. 58 city pages run on one metafield-driven template. GSAP and Lenis add motion, type is fluid, and there's a URL redirect plan for the cutover.",
    result: "All 58 city pages are live, plus the reviews and blog templates. Service and grade pages are verified on the draft theme.",
    tags: ["Figma", "Metafields", "GSAP", "Migration", "SEO"],
    link: { href: "https://usedconex.com", label: "Visit usedconex.com", external: true },
    image: "/work/usedconex.webp",
  },
  {
    name: "Klone Scents",
    meta: "Product page · Fragrance · 2026",
    title: "Klone Scents — build-your-own bundle",
    brief: "Let shoppers mix any of eight scents into 1, 3 or 5-bottle offers, with gifts that unlock by tier.",
    built: "A custom bundle picker block with offer cards, a gift panel, a live subtotal and an accessible scent dialog. It syncs with Kaching so discounts and gifts stay native.",
    result: "Every tier was verified against real Shopify cart totals ($39.99 / $79.99 / $119.99), on mobile and by keyboard.",
    tags: ["Liquid", "JavaScript", "Kaching", "Markets", "A11y"],
    link: { href: "https://klonescents.com", label: "Visit klonescents.com", external: true },
    image: "/work/klone.webp",
  },
  {
    name: "Deen Health",
    meta: "Custom cart · Halal supplements · 2026",
    title: "Deen Health — a custom cart that sells the routine",
    brief: "Replace the theme's basic cart with one that moves customers from a one-time purchase to a subscription, and from a 30-day to a 90- or 180-day supply, without leaving the cart.",
    built: "A custom cart drawer (Liquid section, ~590 lines of JavaScript, CSS) that takes over every add-to-cart form and header cart link. Customers switch one-time or subscription plans, Single, Duo or Family sets and quantities in place. It shows one offer at a time (one-time → monthly, then 30 → 90 → 180 days) with the saving worked out from catalogue prices, so discount codes don't distort it, and remembers when someone declines. Product recommendations carry their own purchase options, with a free-shipping message by country.",
    result: "Live on deenhealth.co. Every change runs through one queue that locks the cart and recovers if it changed elsewhere. It's keyboard and screen-reader friendly (focus trap, Escape, status announcements), and every offer is editable from the theme editor.",
    tags: ["Liquid", "JavaScript", "Selling plans", "Cart AJAX API", "Accessibility"],
    link: { href: "https://www.deenhealth.co", label: "Visit deenhealth.co", external: true },
    image: "/work/deen-cart.webp",
  },
  {
    name: "Crunchy Girl Granola",
    meta: "Theme + private app · Food · 2026",
    title: "Crunchy Girl Granola — custom theme and admin tooling",
    brief: "Turn a Lovable prototype into a real store, and give the owners a safe way to manage products and Seal subscriptions.",
    built: "An Online Store 2.0 theme restyled to match the prototype with custom homepage sections. Plus a private admin app that uses Admin GraphQL and the Seal Subscriptions API.",
    result: "Cart, checkout, search and variants work out of the box. Write commands in the admin app need explicit confirmation.",
    tags: ["Dawn", "Liquid", "Admin GraphQL", "Seal", "Node.js"],
    image: "/work/crunchy.webp",
    link: { href: "https://www.crunchygirlgranola.com", label: "Visit crunchygirlgranola.com", external: true },
  },
];

// Every project in Dev Work. `type` drives the filter tabs on the page.
export const projects = [
  // Shopify stores & themes
  { name: "The Own Studio", type: "Shopify", industry: "Fashion & Apparel", what: "Ready-to-wear launch system: metafield-driven stages from coming soon to pre-order to on sale, notify-me, size guide and a GDPR-ready Mailchimp signup", stack: "Dawn · Metafields · STOQ · Mailchimp", url: "https://theownstudio.com", image: "/work/ownstudio.webp" },
  { name: "Mad Monkey Transfers", type: "Shopify", industry: "Arts, Books & Gifts", what: "DTF product page and an upload-or-build chooser wired into the Gang Sheet and shirt builder apps, plus vinyl banner and patch templates", stack: "Dawn · Custom sections", url: "https://madmonkeytransfers.com", image: "/work/madmonkey.webp" },
  { name: "US Filtermaxx", type: "Shopify", industry: "Industrial & Trade", what: "37 custom sections for an industrial centrifuge and pump store, with suction and discharge hose sizing calculators and a hose kit builder", stack: "Dawn · Custom sections · JavaScript", url: "https://usfiltermaxx.com", image: "/work/usfiltermaxx.webp" },
  { name: "Revarla", type: "Shopify", industry: "Beauty & Skincare", what: "Replo product page rebuilt natively in the theme, with Kaching bundle selectors and free-gift cart lines", stack: "Elixir theme · Kaching", url: "https://revarla.com", image: "/work/revarla.webp" },
  { name: "Used Conex", type: "Shopify", industry: "Industrial & Trade", what: "WordPress → Shopify migration, Figma build, 58 city pages", stack: "Dawn · Metafields · GSAP", url: "https://usedconex.com", image: "/work/usedconex.webp" },
  { name: "Reactistan", type: "Shopify", industry: "Arts, Books & Gifts", what: "Custom truck-art brand theme with Urdu lettering and a retro-TV video block", stack: "Dawn · Custom sections", url: "https://www.reactistan.com", image: "/work/reactistan.webp" },
  { name: "Chazoku", type: "Shopify", industry: "Food & Drink", what: "Recharge subscriptions, app-proxy bridge, Shopify Flow", stack: "Broadcast · Recharge", url: "https://chazoku.com", image: "/work/chazoku.webp" },
  { name: "Klone Scents", type: "Shopify", industry: "Beauty & Skincare", what: "Custom bundle picker synced with Kaching", stack: "Shrine PRO · JavaScript", url: "https://klonescents.com", image: "/work/klone.webp" },
  { name: "DrinkLAF", type: "Shopify", industry: "Food & Drink", what: "SEAL Subscribe & Save, customer-service tooling audit", stack: "SEAL · Klaviyo", url: "https://drinklaf.com", image: "/work/drinklaf.webp" },
  { name: "Rooflights & Skylights UK", type: "Shopify", industry: "Home & Living", what: "Juliet Balconies category, Boost filter fixes", stack: "Boost · Liquid", url: "https://www.rooflightsandskylightsuk.co.uk", image: "/work/rooflights.webp" },
  { name: "Puppo Labs", type: "Shopify", industry: "Pets", what: "Custom theme from Figma for an Australian dog-supplement brand", stack: "Skeleton theme · OS 2.0", image: "/work/puppo.webp" },
  { name: "Crunchy Girl Granola", type: "Shopify", industry: "Food & Drink", what: "Custom theme from a Lovable design + private admin app", stack: "Dawn · Seal · Admin API", url: "https://www.crunchygirlgranola.com", image: "/work/crunchy.webp" },
  { name: "Vitality Cycles", type: "Shopify", industry: "Health & Supplements", what: "Suite of custom homepage, PDP and landing sections", stack: "Dawn · Custom sections", url: "https://vitalitycycles.com", image: "/work/vitality.webp" },
  { name: "Deen Health", type: "Shopify", industry: "Health & Supplements", what: "Custom cart drawer with subscription and supply upsells, plus store customisation", stack: "Local theme", url: "https://www.deenhealth.co", image: "/work/deen.webp" },
  { name: "Aitan Safa Label", type: "Shopify", industry: "Fashion & Apparel", what: "Fashion store on Dawn with seasonal collections", stack: "Dawn", url: "https://aitansafalabel.com", image: "/work/aitan.webp" },
  { name: "The Scooter Place", type: "Shopify", industry: "Automotive", what: "Store design, Admin API launch audit and an admin tools app", stack: "Prestige · Admin API", url: "https://thescooter.place", image: "/work/scooter.webp" },
  { name: "Henley Spirit", type: "Shopify", industry: "Jewellery & Watches", what: "Jewellery store customisation", stack: "Essentials theme", url: "https://henleyspirit.com", image: "/work/henley.webp" },
  { name: "Alohi", type: "Shopify", industry: "Food & Drink", what: "Theme build with Playwright browser checks", stack: "Horizon", url: "https://drinkalohi.com", image: "/work/alohi.webp" },
  { name: "Cooper's Gang", type: "Shopify", industry: "Pets", what: "Dog grooming and boutique store customisation", stack: "Honey theme", url: "https://coopersgang.co.uk", image: "/work/coopers.webp" },
  { name: "Chroma Skin Tech", type: "Shopify", industry: "Beauty & Skincare", what: "Skincare-device store customisation", stack: "Purity theme", url: "https://chromaskintech.com", image: "/work/chroma.webp" },
  { name: "Salthouse the Label", type: "Shopify", industry: "Fashion & Apparel", what: "Sun-protective swimwear store customisation", stack: "Dawn", image: "/work/salthouse.webp" },
  { name: "Insta Shower", type: "Shopify", industry: "Beauty & Skincare", what: "Teen hygiene brand store customisation", stack: "Dawn", url: "https://www.instashower.com", image: "/work/instashower.webp" },
  { name: "ST Threadz", type: "Shopify", industry: "Fashion & Apparel", what: "Fashion store custom sections", stack: "Liquid", url: "https://stthreadz.com", image: "/work/stthreadz.webp" },
  { name: "Bee Upload Kit — demo site", type: "Shopify", industry: "Software & Apps", what: "Custom demo theme and marketing site for Bee Creative's file-upload app: hero, pricing, docs, live demo grid and two print-shop demo stores", stack: "Custom Liquid theme · OS 2.0 · HTML", image: "/work/uploadkit.webp" },
  // Shopify apps
  { name: "Gang Sheet Builder", type: "Apps", industry: "Software & Apps", what: "DTF gang-sheet editor with auto-nesting, and print-ready PDF and PNG files on every paid order", stack: "React Router · Konva · Prisma", url: "https://gangsheet.beecreativeapps.com", image: "/work/gangsheet.webp" },
  { name: "Mad Monkey Inkz shirt builder", type: "Apps", industry: "Arts, Books & Gifts", what: "Custom shirt order app: 3D garment preview, server-side pricing, draft orders and printable production sheets", stack: "React Router · three.js · Admin extensions", image: "/work/shirtbuilder.webp" },
  { name: "Bee Pre Order", type: "Apps", industry: "Software & Apps", what: "Public app plus its website and demo store: pre-orders, deposits, back-in-stock alerts", stack: "React Router · Polaris", url: "https://bpo.beecreative.pk", image: "/work/beepreorder.webp" },
  { name: "Bee Bundle Box", type: "Apps", industry: "Software & Apps", what: "Public app plus its website and demo theme: build-your-own bundle boxes", stack: "React Router · Extensions · Liquid", image: "/work/bundlebox.webp" },
  { name: "Parcel Intelligence", type: "Apps", industry: "Software & Apps", what: "Extension-only Shopify app for a store migration", stack: "Preact · App Bridge", url: "https://parcelintelligence.com.au", image: "/work/pts.webp" },
  { name: "Northfield", type: "Apps", industry: "Industrial & Trade", what: "HS code and country-of-origin bulk updates with GraphQL bulk operations", stack: "Admin GraphQL", url: "https://www.northfield.com", image: "/work/northfield.webp" },
  // Web & WordPress
  { name: "Quatréa", type: "Web", industry: "Beauty & Skincare", what: "Scrollytelling perfume concept with refractive 3D bottles on one persistent WebGL stage", stack: "Three.js · R3F · GSAP", url: "https://izainpasha.github.io/quatrea/", image: "/work/quatrea.webp" },
  { name: "Bella Vista Saddle Club", type: "Web", industry: "Fitness & Sports", what: "Private riding-club site with a 3D estate walk-through driven by scroll", stack: "React · Three.js · GSAP", url: "https://bella-vista-saddle-club.pages.dev", image: "/work/bellavista.webp" },
  { name: "Villa Luxa", type: "Web", industry: "Travel & Hospitality", what: "Two homepage concepts for a Sintra boutique hotel, with a shared booking panel", stack: "HTML · GSAP · Lenis", url: "https://izainpasha.github.io/villaluxa-redesign/", image: "/work/villaluxa.webp" },
  { name: "Artis Trade Alliance", type: "Web", industry: "Professional Services", what: "17-page site with Zoho CRM forms, consent-gated GA4 and a REST deploy pipeline", stack: "WordPress · Elementor · PHP", image: "/work/artis.webp" },
  { name: "Boston Business Services", type: "Web", industry: "Professional Services", what: "GA4 behind cookie consent, tracking leads, calls, emails and bookings", stack: "WordPress · GA4", url: "https://bostonbservices.com", image: "/work/boston.webp" },
  { name: "Infuse Digitals", type: "Web", industry: "Professional Services", what: "Agency site rebuilt from a WordPress backup", stack: "React · Vite · GSAP · Lenis", url: "https://infusedigitals.com", image: "/work/infuse.webp" },
  { name: "Adjuvia Therapeutics", type: "Web", industry: "Medical & Clinics", what: "Homepage built from Figma", stack: "WordPress", url: "https://adjuvia.com", image: "/work/adjuvia.webp" },
  { name: "Paradise Jets", type: "Web", industry: "Travel & Hospitality", what: "Responsive audit and fixes across Elementor pages", stack: "WordPress · Elementor", url: "https://paradisejets.com", image: "/work/paradise.webp" },
  { name: "Easystyle Landscaping", type: "Web", industry: "Home & Living", what: "Patio & paving page rebuild, image SEO", stack: "WordPress · Divi", url: "https://www.easystylelandscaping.ie", image: "/work/easystyle.webp" },
  { name: "SAK Professional", type: "Web", industry: "Real Estate & Finance", what: "Accounting services and homepage rebuild", stack: "WordPress · Elementor", url: "https://sakprofessional.ca", image: "/work/sak.webp" },
  { name: "The Artes Group", type: "Web", industry: "Real Estate & Finance", what: "WordPress site work via a custom REST connector", stack: "WordPress · PHP", url: "https://theartesgroup.com", image: "/work/artes.webp" },
  { name: "ExitArchitect", type: "Web", industry: "Real Estate & Finance", what: "Landing page for a founder exit and relocation adviser", stack: "HTML", image: "/work/exitright.webp" },
  { name: "Jordan RSVP", type: "Web", industry: "Professional Services", what: "Form → Zapier → Klaviyo access-code email flow", stack: "Zapier · Klaviyo", image: "/work/jordan.webp" },
];

export const process = [
  { title: "Scope", body: "Requirements, technical scoping and a timeline you can hold me to." },
  { title: "Build", body: "Theme or app built in sprints, with code review before anything merges." },
  { title: "QA", body: "Cross-browser and device testing against the original design." },
  { title: "Launch", body: "Planned release with a rollback path, so your store never goes dark." },
  { title: "Support", body: "Post-launch fixes and improvements as your store grows." },
];

export const experience = [
  {
    company: "Beecreative.pk",
    dates: "Mar 2021 – Present",
    summary: "300+ Shopify and eCommerce projects across many industries, from custom themes to custom apps.",
    roles: [
      {
        title: "Production Manager",
        dates: "Feb 2025 – Present",
        body: "I take client projects from scoping to launch: requirements, technical plan, the build and the release. Clients deal with me directly on every technical decision.",
        current: true,
      },
      {
        title: "Team Lead",
        dates: "Mar 2024 – Feb 2025",
        body: "Built the most complex client work: custom apps, integrations and theme architecture, and checked every release against Shopify best practices before it went live.",
      },
      {
        title: "Senior CMS Developer",
        dates: "Jun 2022 – Mar 2024",
        body: "Built custom themes from scratch and custom apps on the Admin and Storefront APIs. Owned complex client requirements end to end.",
      },
      {
        title: "Junior CMS Developer",
        dates: "Mar 2021 – Jun 2022",
        body: "Built and customised storefronts with Liquid, sections and metafield-driven content. Handled client change requests and bug fixes.",
      },
    ],
  },
  {
    company: "WeBytez Technologies",
    dates: "Oct 2019 – Dec 2020",
    roles: [
      {
        title: "Project Manager (Service Delivery)",
        body: "Ran client communication, requirements and delivery for web and digital products.",
      },
    ],
  },
];

export const education = "BS Computer Science, Sir Syed University of Engineering & Technology (2018–2022)";
// First stop on the career timeline.
export const study = { title: "BS Computer Science", company: "Sir Syed University of Engineering & Technology", dates: "2018 – 2022", body: "Computer science degree, studied alongside my first project-management role." };

// Tech tiles: `mark` is the short label on the tile, `bg`/`fg` are the brand colours.
export const tech = [
  { name: "JavaScript", mark: "JS", bg: "#F7DF1E", fg: "#1A1A1A" },
  { name: "TypeScript", mark: "TS", bg: "#3178C6", fg: "#FFFFFF" },
  { name: "HTML5", mark: "5", bg: "#E34F26", fg: "#FFFFFF" },
  { name: "CSS / SCSS", mark: "Sass", bg: "#C6538C", fg: "#FFFFFF" },
  { name: "React", mark: "Re", bg: "#61DAFB", fg: "#0B2530" },
  { name: "Node.js", mark: "N", bg: "#417E38", fg: "#FFFFFF" },
  { name: "Shopify", mark: "S", bg: "#5E8E3E", fg: "#FFFFFF" },
  { name: "Liquid", mark: "{%}", bg: "#95BF47", fg: "#14210A" },
  { name: "Polaris", mark: "P", bg: "#008060", fg: "#FFFFFF" },
  { name: "Remix / React Router", mark: "RR", bg: "#121212", fg: "#FFFFFF" },
  { name: "GraphQL", mark: "GQL", bg: "#E10098", fg: "#FFFFFF" },
  { name: "PHP", mark: "php", bg: "#777BB4", fg: "#FFFFFF" },
  { name: "WordPress", mark: "W", bg: "#21759B", fg: "#FFFFFF" },
  { name: "Elementor", mark: "E", bg: "#92003B", fg: "#FFFFFF" },
  { name: "Webflow", mark: "Wf", bg: "#146EF5", fg: "#FFFFFF" },
  { name: "Express.js", mark: "ex", bg: "#3A3A3A", fg: "#FFFFFF" },
  { name: "MySQL", mark: "SQL", bg: "#00758F", fg: "#FFFFFF" },
  { name: "PostgreSQL", mark: "PG", bg: "#336791", fg: "#FFFFFF" },
  { name: "Prisma", mark: "▲", bg: "#2D3748", fg: "#FFFFFF" },
  { name: "GSAP", mark: "GS", bg: "#0AE448", fg: "#0E1A10" },
  { name: "Vite", mark: "V", bg: "#646CFF", fg: "#FFFFFF" },
  { name: "Git / GitHub", mark: "GH", bg: "#F05032", fg: "#FFFFFF" },
  { name: "Figma", mark: "F", bg: "#F24E1E", fg: "#FFFFFF" },
  { name: "Adobe XD", mark: "Xd", bg: "#470137", fg: "#FF61F6" },
  { name: "Jira", mark: "J", bg: "#0052CC", fg: "#FFFFFF" },
  { name: "ClickUp", mark: "CU", bg: "#7B68EE", fg: "#FFFFFF" },
  { name: "Asana", mark: "A", bg: "#F06A6A", fg: "#FFFFFF" },
  { name: "Monday", mark: "m", bg: "#FF3D57", fg: "#FFFFFF" },
  { name: "Trello", mark: "T", bg: "#0052CC", fg: "#FFFFFF" },
];

// The stack section prints these groups as an npm ls tree (names match the tech list above).
export const stack = [
  { group: "languages", items: ["JavaScript", "TypeScript", "HTML5", "CSS / SCSS", "PHP"] },
  { group: "shopify", items: ["Shopify", "Liquid", "Polaris", "Remix / React Router", "GraphQL"] },
  { group: "frontend", items: ["React", "GSAP", "Vite"] },
  { group: "cms", items: ["WordPress", "Elementor", "Webflow"] },
  { group: "backend-and-data", items: ["Node.js", "Express.js", "MySQL", "PostgreSQL", "Prisma"] },
  { group: "design-and-tools", items: ["Figma", "Adobe XD", "Git / GitHub"] },
  { group: "delivery", items: ["Jira", "ClickUp", "Asana", "Monday", "Trello"] },
];

export const delivery = ["Agile / Scrum", "Sprint planning", "Code review", "QA & releases", "Jira", "ClickUp", "Asana", "Monday", "Trello"];
