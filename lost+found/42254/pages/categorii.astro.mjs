globalThis.process ??= {}; globalThis.process.env ??= {};
import { e as createComponent, p as renderComponent, r as renderTemplate, m as maybeRenderHead, h as addAttribute } from '../chunks/astro/server_D07mPrnP.mjs';
import { $ as $$Main } from '../chunks/main_DRgd9m8c.mjs';
import { $ as $$TopBar, a as $$Header, b as $$Footer, c as $$WhatsAppButton } from '../chunks/WhatsAppButton_CEYBnWNZ.mjs';
/* empty css                                     */
export { renderers } from '../renderers.mjs';

const $$Categorii = createComponent(($$result, $$props, $$slots) => {
  const categorii = [
    {
      id: "b1",
      name: "Categoria B1",
      title: "Cvadricicluri",
      description: "Permis pentru cvadricicluri u\u0219oare \u0219i ATV-uri - po\u021Bi ob\u021Bine la 16 ani!",
      icon: "https://i.imgur.com/hqiaA9w.png",
      isImage: true,
      minAge: "16 ani",
      duration: "3-4 s\u0103pt\u0103m\xE2ni",
      vehicles: "Cvadricicluri",
      link: "/categorii/categoria-b1",
      badge: "De la 16 ani",
      color: "#10b981"
    },
    {
      id: "b",
      name: "Categoria B",
      title: "Autoturisme",
      description: "Cel mai popular permis! Pentru autoturisme p\xE2n\u0103 la 3.5 tone \u0219i maxim 9 locuri.",
      icon: "\u{1F697}",
      minAge: "17 ani 9 luni",
      duration: "4 s\u0103pt\u0103m\xE2ni",
      vehicles: "Autoturisme",
      link: "/categorii/categoria-b",
      badge: "Cel Mai Popular",
      color: "#dc2626"
    },
    {
      id: "b-extins",
      name: "Categoria B Extins",
      title: "Rulote & Remorci (Cod 96)",
      description: "Trac\u021Bioneaz\u0103 rulote \u0219i remorci \xEEntre 3.501-4.250 kg - F\u0102R\u0102 examen teoretic!",
      icon: "\u{1F3D5}\uFE0F",
      minAge: "18 ani",
      duration: "1-2 luni",
      vehicles: "Rulote Mari",
      link: "/categorii/categoria-b-extins",
      badge: "COD 96",
      color: "#7c3aed"
    },
    {
      id: "be",
      name: "Categoria BE",
      title: "Auto + Remorc\u0103",
      description: "Extinde categoria B pentru a tracta remorci peste 750 kg \u0219i p\xE2n\u0103 la 7 tone.",
      icon: "\u{1F699}",
      minAge: "18 ani",
      duration: "3-4 s\u0103pt\u0103m\xE2ni",
      vehicles: "Auto + Remorc\u0103",
      link: "/categorii/categoria-be",
      badge: "Extensie B",
      color: "#f59e0b"
    },
    {
      id: "c",
      name: "Categoria C",
      title: "Camioane",
      description: "Permis pentru camioane \u0219i vehicule grele peste 3.5 tone.",
      icon: "\u{1F69B}",
      minAge: "18 ani",
      duration: "6-7 s\u0103pt\u0103m\xE2ni",
      vehicles: "Camioane",
      link: "/categorii/categoria-c",
      badge: "Profesional",
      color: "#2563eb"
    },
    {
      id: "ce",
      name: "Categoria CE",
      title: "TIR-uri",
      description: "Pentru conducerea ansamblurilor de camioane cu remorc\u0103 (TIR).",
      icon: "\u{1F69A}",
      minAge: "18 ani",
      duration: "2-3 luni",
      vehicles: "TIR-uri",
      link: "/categorii/categoria-ce",
      badge: "Profesional",
      color: "#7c3aed"
    },
    {
      id: "d",
      name: "Categoria D",
      title: "Autobuze",
      description: "Permis pentru autobuze \u0219i transport public de persoane.",
      icon: "\u{1F68C}",
      minAge: "24 ani",
      duration: "6-7 s\u0103pt\u0103m\xE2ni",
      vehicles: "Autobuze",
      link: "/categorii/categoria-d",
      badge: "Transport Public",
      color: "#dc2626"
    }
  ];
  return renderTemplate`${renderComponent($$result, "MainLayout", $$Main, { "pageClass": "categorii-page", "data-astro-cid-5e2qsrcx": true }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "TopBar", $$TopBar, { "data-astro-cid-5e2qsrcx": true })} ${renderComponent($$result2, "Header", $$Header, { "data-astro-cid-5e2qsrcx": true })}  ${maybeRenderHead()}<section class="hero-categorii" data-astro-cid-5e2qsrcx> <div class="container" data-astro-cid-5e2qsrcx> <div class="hero-categorii-content" data-astro-cid-5e2qsrcx> <h1 data-astro-cid-5e2qsrcx>🚗 Toate Categoriile de Permis Auto</h1> <p data-astro-cid-5e2qsrcx>Alege categoria potrivită pentru tine! De la cvadricicluri la TIR-uri.</p> </div> </div> </section>  <section class="categorii-section" data-astro-cid-5e2qsrcx> <div class="container" data-astro-cid-5e2qsrcx> <div class="categorii-grid" data-astro-cid-5e2qsrcx> ${categorii.map((cat) => renderTemplate`<a${addAttribute(cat.link, "href")} class="categoria-card"${addAttribute(`border-top: 5px solid ${cat.color}`, "style")} data-astro-cid-5e2qsrcx> <div class="categoria-badge"${addAttribute(`background: ${cat.color}`, "style")} data-astro-cid-5e2qsrcx> ${cat.badge} </div> <div class="categoria-icon-wrapper" data-astro-cid-5e2qsrcx> ${cat.isImage ? renderTemplate`<img${addAttribute(cat.icon, "src")}${addAttribute(cat.name, "alt")} class="categoria-icon-image" loading="lazy" width="180" height="180" data-astro-cid-5e2qsrcx>` : renderTemplate`<span class="categoria-icon" data-astro-cid-5e2qsrcx>${cat.icon}</span>`} </div> <div class="categoria-info" data-astro-cid-5e2qsrcx> <h2 data-astro-cid-5e2qsrcx>${cat.name}</h2> <h3 data-astro-cid-5e2qsrcx>${cat.title}</h3> <p data-astro-cid-5e2qsrcx>${cat.description}</p> <div class="categoria-details" data-astro-cid-5e2qsrcx> <div class="detail-item" data-astro-cid-5e2qsrcx> <span class="detail-icon" data-astro-cid-5e2qsrcx>🎯</span> <div data-astro-cid-5e2qsrcx> <span class="detail-label" data-astro-cid-5e2qsrcx>Vârstă minimă</span> <span class="detail-value" data-astro-cid-5e2qsrcx>${cat.minAge}</span> </div> </div> <div class="detail-item" data-astro-cid-5e2qsrcx> <span class="detail-icon" data-astro-cid-5e2qsrcx>⏱️</span> <div data-astro-cid-5e2qsrcx> <span class="detail-label" data-astro-cid-5e2qsrcx>Durată</span> <span class="detail-value" data-astro-cid-5e2qsrcx>${cat.duration}</span> </div> </div> <div class="detail-item" data-astro-cid-5e2qsrcx> <span class="detail-icon" data-astro-cid-5e2qsrcx>🚙</span> <div data-astro-cid-5e2qsrcx> <span class="detail-label" data-astro-cid-5e2qsrcx>Vehicule</span> <span class="detail-value" data-astro-cid-5e2qsrcx>${cat.vehicles}</span> </div> </div> </div> <div class="categoria-cta" data-astro-cid-5e2qsrcx> <span class="cta-text" data-astro-cid-5e2qsrcx>Vezi Detalii Complete</span> <span class="cta-arrow" data-astro-cid-5e2qsrcx>→</span> </div> </div> </a>`)} </div> </div> </section>  <section class="cta-categorii" data-astro-cid-5e2qsrcx> <div class="container" data-astro-cid-5e2qsrcx> <div class="cta-content" data-astro-cid-5e2qsrcx> <h2 data-astro-cid-5e2qsrcx>🤔 Nu știi ce categorie să alegi?</h2> <p data-astro-cid-5e2qsrcx>Contactează-ne și te ajutăm să găsești categoria perfectă pentru nevoile tale!</p> <div class="cta-buttons" data-astro-cid-5e2qsrcx> <a href="tel:0744420905" class="btn-cta btn-primary" data-astro-cid-5e2qsrcx>📞 Sună: 0744 420 905</a> <a href="/#contact" class="btn-cta btn-secondary" data-astro-cid-5e2qsrcx>📧 Trimite Mesaj</a> </div> </div> </div> </section> ${renderComponent($$result2, "Footer", $$Footer, { "data-astro-cid-5e2qsrcx": true })} ${renderComponent($$result2, "WhatsAppButton", $$WhatsAppButton, { "data-astro-cid-5e2qsrcx": true })} ` })}  `;
}, "/app/src/pages/categorii.astro", void 0);

const $$file = "/app/src/pages/categorii.astro";
const $$url = "/categorii";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Categorii,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
