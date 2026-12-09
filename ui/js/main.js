/* Golden Era: UI prototype behaviour
   Partials (header/footer) · icon sprite · nav · reveal · filters · lightbox · form
   In the Next.js build these become <SiteHeader/>, <SiteFooter/>, an <Icon/> component and client components. */
(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");

  const ASSETS = "../assets";
  const page = document.body.dataset.page || "home";

  /* ---------- Icon sprite (Lucide-style paths, 24×24, stroke) ---------- */
  const ICONS = {
    "arrow-right": '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    "arrow-up-right": '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    "phone": '<path d="M13.83 16.57a1 1 0 0 0 1.21-.3l.36-.47A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.47.35a1 1 0 0 0-.29 1.23 14 14 0 0 0 6.39 6.39"/>',
    "mail": '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    "pin": '<path d="M20 10c0 5-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 15 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    "clock": '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    "menu": '<path d="M4 7h16M4 12h16M4 17h10"/>',
    "x": '<path d="M18 6 6 18M6 6l12 12"/>',
    "plus": '<path d="M12 5v14M5 12h14"/>',
    "check": '<path d="M20 6 9 17l-5-5"/>',
    "chevron-down": '<path d="m6 9 6 6 6-6"/>',
    "shield": '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    "sun": '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    "zap": '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
    "cctv": '<path d="M16.75 12h3.63a1 1 0 0 1 .9 1.45l-2.04 4.07a1 1 0 0 1-1.7.13l-2.13-2.97"/><path d="M17.1 9.05a1 1 0 0 1 .45 1.34l-3.1 6.21a1 1 0 0 1-1.35.45L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.92 2.92 0 0 1 3.92-1.3z"/><path d="M2 19h3.76a2 2 0 0 0 1.8-1.1L9 15"/><path d="M2 21v-4"/><path d="M7 9h.01"/>',
    "route": '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
    "droplets": '<path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/>',
    "wifi": '<path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.86a10 10 0 0 1 14 0"/><path d="M8.5 16.43a5 5 0 0 1 7 0"/>',
    "key": '<path d="M2.59 17.41A2 2 0 0 0 2 18.83V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.17a2 2 0 0 0 1.42-.59l.81-.81a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',
    "home": '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    "users": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    "globe": '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    "trending": '<path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/>',
    "building": '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4M10 10h4M10 14h4M10 18h4"/>',
    "file-check": '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9 15 2 2 4-4"/>',
    "wallet": '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
    "calendar": '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    "expand": '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
    "bed": '<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>',
    "ruler": '<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2M11.5 9.5l2-2M8.5 6.5l2-2M17.5 15.5l2-2"/>',
    "leaf": '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    "video": '<path d="m16 13 5.22 3.48a.5.5 0 0 0 .78-.42V7.87a.5.5 0 0 0-.75-.43L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
    "landmark": '<path d="M10 18v-7M14 18v-7M18 18v-7M6 18v-7"/><path d="M11.12 2.2a2 2 0 0 1 1.76 0l7.87 3.85c.47.23.31.95-.22.95H3.47c-.53 0-.7-.72-.22-.95z"/><path d="M3 22h18"/>',
    "dashboard": '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
    "hard-hat": '<path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"/><path d="M14 6a6 6 0 0 1 6 6v3"/><path d="M4 15v-3a6 6 0 0 1 6-6"/><rect x="2" y="15" width="20" height="4" rx="1"/>',
    "scale": '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
    "megaphone": '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
    "crown": '<path d="M11.56 3.27a.5.5 0 0 1 .88 0l2.95 5.6a1 1 0 0 0 1.52.3l4.27-3.67a.5.5 0 0 1 .8.52l-2.83 10.25a1 1 0 0 1-.96.73H5.81a1 1 0 0 1-.96-.73L2.02 6.02a.5.5 0 0 1 .8-.52l4.27 3.67a1 1 0 0 0 1.52-.3z"/><path d="M5 21h14"/>',
    "fingerprint": '<path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M2 12a10 10 0 0 1 18-6"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .13-5.35 0-6"/><path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M9 6.8a6 6 0 0 1 9 5.2v2"/>',
    "cpu": '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/>',
  };
  const sprite = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  sprite.setAttribute("aria-hidden", "true");
  sprite.style.display = "none";
  sprite.innerHTML = Object.entries(ICONS).map(([id, d]) => `<symbol id="i-${id}" viewBox="0 0 24 24">${d}</symbol>`).join("");
  document.body.prepend(sprite);
  const icon = (name, cls = "") => `<svg class="icon ${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  window.GE_ICON = icon;

  /* ---------- Partials ---------- */
  const NAV = [
    ["about", "About", "about.html"],
    ["properties", "Properties", "properties.html"],
    ["projects", "Projects", "projects.html"],
    ["invest", "Invest", "invest.html"],
    ["contact", "Contact", "contact.html"],
  ];
  const navLinks = NAV.map(([id, label, href]) => `<a href="${href}"${id === page ? ' aria-current="page"' : ""}>${label}</a>`).join("");

  const header = `
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header${page === "home" ? "" : " is-solid"}" data-component="SiteHeader">
    <div class="utility-bar">
      <div class="container">
        <span>${icon("calendar")} Site inspections across Abuja · Lagos · Sagamu, Mon–Fri 8:30–5:30, Sat 10:00–3:00</span>
        <div class="utility-bar__group">
          <a href="tel:+2347032351731">${icon("phone")} +234 703 235 1731</a>
          <a href="mailto:goldenerahomeandpropertiesltd@gmail.com">${icon("mail")} goldenerahomeandpropertiesltd@gmail.com</a>
        </div>
      </div>
    </div>
    <div class="header-main">
      <div class="container">
        <a class="brand" href="index.html" aria-label="Golden Era Homes and Properties, home">
          <img src="${ASSETS}/brand/logo-full-color.png" alt="Golden Era Home and Properties" width="1008" height="644">
        </a>
        <nav class="nav" aria-label="Primary">${navLinks}</nav>
        <div class="header-actions">
          <a class="header-phone" href="tel:+2347011144101">${icon("phone")}<span>+234 701 114 4101</span></a>
          <a class="btn btn--gold btn--sm" href="contact.html">Book an inspection</a>
          <button class="nav-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="drawer">${icon("menu", "icon--lg")}</button>
        </div>
      </div>
    </div>
  </header>
  <div class="drawer" id="drawer" role="dialog" aria-modal="true" aria-label="Menu">
    <div class="drawer__top">
      <img src="${ASSETS}/brand/logo-full-color.png" alt="Golden Era Home and Properties">
      <button class="nav-toggle" style="display:inline-flex" type="button" aria-label="Close menu" data-close>${icon("x", "icon--lg")}</button>
    </div>
    <nav aria-label="Mobile">
      <a href="index.html"${page === "home" ? ' aria-current="page"' : ""}>Home ${icon("arrow-right")}</a>
      ${NAV.map(([id, label, href]) => `<a href="${href}"${id === page ? ' aria-current="page"' : ""}>${label} ${icon("arrow-right")}</a>`).join("")}
    </nav>
    <div class="drawer__foot">
      <a class="btn btn--gold" href="contact.html">Book an inspection ${icon("arrow-right")}</a>
      <a href="tel:+2347032351731">${icon("phone")} +234 703 235 1731</a>
      <a href="tel:+2347011144101">${icon("phone")} +234 701 114 4101</a>
      <a href="mailto:goldenerahomeandpropertiesltd@gmail.com">${icon("mail")} goldenerahomeandpropertiesltd@gmail.com</a>
    </div>
  </div>`;

  const footer = `
  <footer class="site-footer" data-component="SiteFooter">
    <div class="container footer-grid">
      <div class="footer-brand">
        <img src="${ASSETS}/brand/logo-full-color.png" alt="Golden Era Home and Properties" loading="lazy">
        <p>Smart, title-verified homes and serviced plots across Abuja, Lagos and Sagamu, built to the Golden Era Construction Pledge.</p>
      </div>
      <div>
        <h2>Company</h2>
        <ul>
          <li><a href="about.html">About us</a></li>
          <li><a href="about.html#leadership">Leadership</a></li>
          <li><a href="projects.html">Projects</a></li>
          <li><a href="invest.html">Invest &amp; Diaspora</a></li>
        </ul>
      </div>
      <div>
        <h2>Properties</h2>
        <ul>
          <li><a href="properties.html#catalogue">Smart duplexes</a></li>
          <li><a href="properties.html#catalogue">Serviced plots</a></li>
          <li><a href="properties.html#range">Consultancy &amp; JVs</a></li>
          <li><a href="properties.html#financing">Milestone payments</a></li>
        </ul>
      </div>
      <div>
        <h2>Head office</h2>
        <ul class="footer-contact">
          <li>${icon("pin")}<span>Suite S04, Gouba Plaza, Utako District, Abuja, FCT</span></li>
          <li>${icon("phone")}<span><a href="tel:+2347032351731">+234 703 235 1731</a><br><a href="tel:+2347011144101">+234 701 114 4101</a></span></li>
          <li>${icon("mail")}<span><a href="mailto:goldenerahomeandpropertiesltd@gmail.com">goldenerahomeandpropertiesltd@gmail.com</a><br><a href="mailto:Seidu4yunusa@gmail.com">Seidu4yunusa@gmail.com</a></span></li>
          <li>${icon("clock")}<span>Mon–Fri 8:30 AM–5:30 PM<br>Sat 10:00 AM–3:00 PM</span></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="container">
        <span>© ${new Date().getFullYear()} Golden Era Homes and Properties Limited. All rights reserved.</span>
        <span>Registered with the Corporate Affairs Commission, 2023 · RC No. pending</span>
      </div>
    </div>
  </footer>`;

  const headerSlot = document.getElementById("site-header");
  const footerSlot = document.getElementById("site-footer");
  if (headerSlot) headerSlot.outerHTML = header;
  if (footerSlot) footerSlot.outerHTML = footer;

  /* Inline <i data-icon="name"> placeholders → svg */
  document.querySelectorAll("[data-icon]").forEach((el) => {
    el.outerHTML = icon(el.dataset.icon, el.className || "");
  });

  /* ---------- Header scroll state ---------- */
  const siteHeader = document.querySelector(".site-header");
  const onScroll = () => siteHeader && siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Drawer ---------- */
  const drawer = document.getElementById("drawer");
  const openBtn = document.querySelector(".header-actions .nav-toggle");
  const setDrawer = (open) => {
    drawer.classList.toggle("is-open", open);
    openBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open) drawer.querySelector("[data-close]").focus(); else openBtn.focus();
  };
  openBtn && openBtn.addEventListener("click", () => setDrawer(true));
  drawer && drawer.querySelector("[data-close]").addEventListener("click", () => setDrawer(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && drawer.classList.contains("is-open")) setDrawer(false); });

  /* ---------- Reveal on scroll ---------- */
  document.querySelectorAll("[data-reveal-group]").forEach((group) => {
    group.querySelectorAll(":scope > *").forEach((child, i) => { child.setAttribute("data-reveal", ""); child.style.setProperty("--d", `${i * 70}ms`); });
  });
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -40px 0px", threshold: 0.01 });
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-in"));
  }

  /* ---------- Property filters ---------- */
  document.querySelectorAll("[data-filters]").forEach((bar) => {
    const target = document.querySelector(bar.dataset.filters);
    bar.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      bar.querySelectorAll("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      const f = btn.dataset.filter;
      target.querySelectorAll("[data-cat]").forEach((card) => { card.hidden = f !== "all" && card.dataset.cat !== f; });
    });
  });

  /* ---------- Lightbox ---------- */
  const items = Array.from(document.querySelectorAll("[data-lightbox]"));
  if (items.length) {
    const lb = document.createElement("div");
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "Image viewer");
    lb.innerHTML = `
      <button class="lightbox__btn lightbox__close" type="button" aria-label="Close">${icon("x")}</button>
      <button class="lightbox__btn lightbox__prev" type="button" aria-label="Previous image">${icon("arrow-right")}</button>
      <figure><img alt=""><figcaption></figcaption></figure>
      <button class="lightbox__btn lightbox__next" type="button" aria-label="Next image">${icon("arrow-right")}</button>`;
    document.body.appendChild(lb);
    const img = lb.querySelector("img"), cap = lb.querySelector("figcaption");
    let group = [], idx = 0, lastFocus = null;
    const show = () => {
      const el = group[idx], im = el.querySelector("img");
      img.src = im.currentSrc || im.src; img.alt = im.alt;
      cap.textContent = `${el.dataset.caption || im.alt}  ·  ${idx + 1} / ${group.length}`;
    };
    const open = (el) => {
      group = items.filter((i) => i.dataset.lightbox === el.dataset.lightbox);
      idx = group.indexOf(el); lastFocus = el; show();
      lb.classList.add("is-open"); document.body.style.overflow = "hidden";
      lb.querySelector(".lightbox__close").focus();
    };
    const close = () => { lb.classList.remove("is-open"); document.body.style.overflow = ""; lastFocus && lastFocus.focus(); };
    const step = (d) => { idx = (idx + d + group.length) % group.length; show(); };
    items.forEach((el) => el.addEventListener("click", () => open(el)));
    lb.querySelector(".lightbox__close").addEventListener("click", close);
    lb.querySelector(".lightbox__prev").addEventListener("click", () => step(-1));
    lb.querySelector(".lightbox__next").addEventListener("click", () => step(1));
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    });
  }

  /* ---------- Booking form ---------- */
  const form = document.getElementById("booking-form");
  if (form) {
    const params = new URLSearchParams(location.search);
    const unit = params.get("unit");
    if (unit) {
      const sel = form.querySelector("#interest");
      const opt = Array.from(sel.options).find((o) => o.value === unit);
      if (opt) sel.value = unit;
      if (unit === "virtual") { const v = form.querySelector('input[name="hub"][value="virtual"]'); if (v) v.checked = true; }
    }
    const validators = {
      name: (v) => v.trim().length >= 2 || "Please enter your full name.",
      email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Please enter a valid email address.",
      phone: (v) => v.replace(/[^\d+]/g, "").length >= 7 || "Please enter a phone number we can reach you on.",
      interest: (v) => !!v || "Please choose what you're interested in.",
    };
    const check = (input) => {
      const rule = validators[input.name];
      if (!rule) return true;
      const res = rule(input.value);
      const field = input.closest(".field");
      field.classList.toggle("has-error", res !== true);
      field.querySelector(".field__error").textContent = res === true ? "" : res;
      input.setAttribute("aria-invalid", String(res !== true));
      return res === true;
    };
    form.querySelectorAll("input, select").forEach((el) => el.addEventListener("blur", () => check(el)));
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fields = Array.from(form.querySelectorAll("[name]")).filter((el) => validators[el.name]);
      const ok = fields.map(check).every(Boolean);
      const status = document.getElementById("form-status");
      if (!ok) {
        status.textContent = "Please fix the highlighted fields.";
        const first = form.querySelector('[aria-invalid="true"]'); first && first.focus();
        return;
      }
      status.textContent = "Thank you. Your inspection request has been received.";
      form.closest(".form-card").classList.add("is-sent");
    });
  }
})();
