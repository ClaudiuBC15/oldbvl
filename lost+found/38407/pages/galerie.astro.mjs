globalThis.process ??= {}; globalThis.process.env ??= {};
import { e as createComponent, l as renderComponent, n as renderScript, r as renderTemplate, m as maybeRenderHead, h as addAttribute } from '../chunks/astro/server_BZ9jkM_5.mjs';
import { $ as $$Main } from '../chunks/main_Cw1407ov.mjs';
import { $ as $$TopBar, a as $$Header, b as $$Footer, c as $$WhatsAppButton } from '../chunks/WhatsAppButton_CDnOFc0D.mjs';
/* empty css                                   */
export { renderers } from '../renderers.mjs';

const $$Galerie = createComponent(($$result, $$props, $$slots) => {
  const galleryImages = [
    // Sediul
    { src: "https://i.imgur.com/dxsvS4U.jpeg", alt: "Sediul START DRIVE", category: "sediu", title: "Sediul Nostru Modern", desc: "Strada M\u0103r\u0103\u0219ti, nr. 12, Suceava" },
    { src: "https://i.imgur.com/a7H0dcY.jpeg", alt: "Interior Sediu", category: "sediu", title: "S\u0103li de Curs", desc: "Spa\u021Bii moderne \u0219i bine echipate" },
    // Flota
    { src: "https://i.imgur.com/eCqJSWH.jpeg", alt: "VW T-Roc", category: "flota", title: "VW T-Roc 2024", desc: "Premium SUV pentru categoria B" },
    { src: "https://i.imgur.com/2bjGLbJ.jpeg", alt: "VW Golf 7", category: "flota", title: "VW Golf 7", desc: "Cea mai popular\u0103 ma\u0219in\u0103 de \xEEnv\u0103\u021Bat" },
    { src: "https://i.imgur.com/bjnQ0GQ.jpeg", alt: "VW Golf 6", category: "flota", title: "VW Golf 6", desc: "Ideal pentru \xEEncep\u0103tori" },
    { src: "https://i.imgur.com/iwfzyf0.jpeg", alt: "VW Tiguan", category: "flota", title: "VW Tiguan + Remorc\u0103", desc: "Categoria B, BE" },
    { src: "https://i.imgur.com/APmyKRo.jpeg", alt: "Relive", category: "flota", title: "Relive 2022", desc: "Categoria B1 - Pentru tineri \u0219oferi" },
    { src: "https://i.imgur.com/hw0FN4b.jpeg", alt: "DAF LF", category: "flota", title: "DAF LF Camion", desc: "Categoria C + CE" },
    // Echipa
    { src: "https://i.imgur.com/miHAgHu.jpeg", alt: "Echipa START DRIVE", category: "echipa", title: "Echipa START DRIVE", desc: "Instructorii no\u0219tri dedica\u021Bi" },
    { src: "https://i.imgur.com/N10JK2n.png", alt: "Instructor", category: "echipa", title: "Instructorii No\u0219tri", desc: "Experien\u021B\u0103 \u0219i profesionalism" },
    // Cursanți
    { src: "https://i.imgur.com/PBC440y.png", alt: "START DRIVE", category: "cursanti", title: "START DRIVE", desc: "Peste 500 absolven\u021Bi ferici\u021Bi" }
  ];
  return renderTemplate`${renderComponent($$result, "MainLayout", $$Main, { "data-astro-cid-fd4xczjg": true }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "TopBar", $$TopBar, { "data-astro-cid-fd4xczjg": true })} ${renderComponent($$result2, "Header", $$Header, { "data-astro-cid-fd4xczjg": true })}  ${maybeRenderHead()}<section class="hero-professional" data-astro-cid-fd4xczjg> <div class="hero-video-bg" data-astro-cid-fd4xczjg> <img src="https://i.imgur.com/dxsvS4U.jpeg" alt="Galerie START DRIVE" class="hero-image" data-astro-cid-fd4xczjg> <div class="hero-overlay-dark" data-astro-cid-fd4xczjg></div> </div> <div class="container hero-container" data-astro-cid-fd4xczjg> <div class="hero-content-pro" data-astro-cid-fd4xczjg> <span class="hero-badge" data-astro-cid-fd4xczjg>Galeria Noastră</span> <h1 class="hero-title-pro" data-astro-cid-fd4xczjg>
Imagini Din <span class="highlight-text" data-astro-cid-fd4xczjg>Viața Noastră</span> </h1> <p class="hero-description" data-astro-cid-fd4xczjg>
Descoperă sediul, flota și echipa START DRIVE în imagini
</p> </div> </div> </section>  <section class="gallery-section-pro" data-astro-cid-fd4xczjg> <div class="container" data-astro-cid-fd4xczjg> <!-- Filter Tabs --> <div class="gallery-filters animate-on-scroll" data-astro-cid-fd4xczjg> <button class="filter-btn active" data-filter="all" data-astro-cid-fd4xczjg>Toate (${galleryImages.length})</button> <button class="filter-btn" data-filter="sediu" data-astro-cid-fd4xczjg>Sediul (2)</button> <button class="filter-btn" data-filter="flota" data-astro-cid-fd4xczjg>Flota (6)</button> <button class="filter-btn" data-filter="echipa" data-astro-cid-fd4xczjg>Echipa (2)</button> <button class="filter-btn" data-filter="cursanti" data-astro-cid-fd4xczjg>Cursanți (1)</button> </div> <!-- Gallery Grid --> <div class="gallery-grid" data-astro-cid-fd4xczjg> ${galleryImages.map((image) => renderTemplate`<div class="gallery-item animate-on-scroll"${addAttribute(image.category, "data-category")} data-astro-cid-fd4xczjg> <img${addAttribute(image.src, "src")}${addAttribute(image.alt, "alt")} loading="lazy" data-astro-cid-fd4xczjg> <div class="gallery-overlay" data-astro-cid-fd4xczjg> <h3 data-astro-cid-fd4xczjg>${image.title}</h3> <p data-astro-cid-fd4xczjg>${image.desc}</p> </div> </div>`)} </div> <!-- CTA Social --> <div class="gallery-cta animate-on-scroll" data-astro-cid-fd4xczjg> <h3 data-astro-cid-fd4xczjg>Vezi Mai Multe Poze!</h3> <p data-astro-cid-fd4xczjg>Urmărește-ne pe social media pentru actualizări zilnice cu imagini din cursuri, absolvenți fericiți și evenimente!</p> <div class="social-links-gallery" data-astro-cid-fd4xczjg> <a href="https://www.facebook.com/profile.php?id=61554748765174" target="_blank" class="social-btn facebook" data-astro-cid-fd4xczjg> <svg fill="currentColor" viewBox="0 0 24 24" width="24" height="24" data-astro-cid-fd4xczjg> <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" data-astro-cid-fd4xczjg></path> </svg>
Facebook
</a> <a href="https://www.instagram.com/scoala_de_soferi_start_drive/" target="_blank" class="social-btn instagram" data-astro-cid-fd4xczjg> <svg fill="currentColor" viewBox="0 0 24 24" width="24" height="24" data-astro-cid-fd4xczjg> <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" data-astro-cid-fd4xczjg></path> </svg>
Instagram
</a> </div> </div> </div> </section>  <section class="stats-bar-gallery" data-astro-cid-fd4xczjg> <div class="container" data-astro-cid-fd4xczjg> <div class="stats-grid-gallery" data-astro-cid-fd4xczjg> <div class="stat-gallery animate-on-scroll" data-astro-cid-fd4xczjg> <span class="stat-number" data-astro-cid-fd4xczjg>${galleryImages.length}</span> <span class="stat-label" data-astro-cid-fd4xczjg>Imagini în Galerie</span> </div> <div class="stat-gallery animate-on-scroll" data-astro-cid-fd4xczjg> <span class="stat-number" data-astro-cid-fd4xczjg>6</span> <span class="stat-label" data-astro-cid-fd4xczjg>Vehicule Moderne</span> </div> <div class="stat-gallery animate-on-scroll" data-astro-cid-fd4xczjg> <span class="stat-number" data-astro-cid-fd4xczjg>500+</span> <span class="stat-label" data-astro-cid-fd4xczjg>Absolvenți Fericiți</span> </div> <div class="stat-gallery animate-on-scroll" data-astro-cid-fd4xczjg> <span class="stat-number" data-astro-cid-fd4xczjg>4.9★</span> <span class="stat-label" data-astro-cid-fd4xczjg>Rating Google</span> </div> </div> </div> </section>  <section class="cta-final-pro" data-astro-cid-fd4xczjg> <div class="container" data-astro-cid-fd4xczjg> <div class="cta-box" data-astro-cid-fd4xczjg> <h2 data-astro-cid-fd4xczjg>Vrei Să Faci Parte Din Povestea Noastră?</h2> <p data-astro-cid-fd4xczjg>Înscrie-te acum și începe instruirea în cele mai bune condiții!</p> <div class="cta-buttons-final" data-astro-cid-fd4xczjg> <a href="/#contact" class="btn-primary-pro" data-astro-cid-fd4xczjg>Contactează-ne</a> <a href="/categorii" class="btn-secondary-pro" data-astro-cid-fd4xczjg><span data-astro-cid-fd4xczjg>Vezi Categorii</span></a> </div> </div> </div> </section> ${renderComponent($$result2, "Footer", $$Footer, { "data-astro-cid-fd4xczjg": true })} ${renderComponent($$result2, "WhatsAppButton", $$WhatsAppButton, { "data-astro-cid-fd4xczjg": true })} ` })}  ${renderScript($$result, "/app/src/pages/galerie.astro?astro&type=script&index=0&lang.ts")}`;
}, "/app/src/pages/galerie.astro", void 0);

const $$file = "/app/src/pages/galerie.astro";
const $$url = "/galerie";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Galerie,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
