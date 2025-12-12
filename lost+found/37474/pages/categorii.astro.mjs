globalThis.process ??= {}; globalThis.process.env ??= {};
import { e as createComponent, l as renderComponent, r as renderTemplate, m as maybeRenderHead } from '../chunks/astro/server_BZ9jkM_5.mjs';
import { $ as $$Main } from '../chunks/main_BElAwUME.mjs';
import { $ as $$TopBar, a as $$Header, b as $$Footer, c as $$WhatsAppButton } from '../chunks/WhatsAppButton_Ca8MtpPy.mjs';
/* empty css                                     */
export { renderers } from '../renderers.mjs';

const $$Categorii = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "MainLayout", $$Main, { "data-astro-cid-5e2qsrcx": true }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "TopBar", $$TopBar, { "data-astro-cid-5e2qsrcx": true })} ${renderComponent($$result2, "Header", $$Header, { "data-astro-cid-5e2qsrcx": true })}  ${maybeRenderHead()}<section class="categorii-hero" data-astro-cid-5e2qsrcx> <div class="container" data-astro-cid-5e2qsrcx> <h1 data-astro-cid-5e2qsrcx>🚗 Categorii Permis Auto</h1> <p data-astro-cid-5e2qsrcx>Alege categoria potrivită pentru nevoile tale</p> </div> </section>  <section class="categorii-grid-section" data-astro-cid-5e2qsrcx> <div class="container" data-astro-cid-5e2qsrcx> <div class="categorii-grid" data-astro-cid-5e2qsrcx> <a href="/categorii/categoria-b" class="categoria-card" data-astro-cid-5e2qsrcx> <div class="categoria-icon" data-astro-cid-5e2qsrcx>🚗</div> <h3 data-astro-cid-5e2qsrcx>Categoria B</h3> <p data-astro-cid-5e2qsrcx>Autoturisme standard cu maximum 9 locuri</p> <span class="see-more" data-astro-cid-5e2qsrcx>Vezi detalii →</span> </a> <a href="/categorii/categoria-b1" class="categoria-card" data-astro-cid-5e2qsrcx> <div class="categoria-icon" data-astro-cid-5e2qsrcx>🏍️</div> <h3 data-astro-cid-5e2qsrcx>Categoria B1</h3> <p data-astro-cid-5e2qsrcx>Cvadricicluri ușoare și grele (16 ani)</p> <span class="see-more" data-astro-cid-5e2qsrcx>Vezi detalii →</span> </a> <a href="/categorii/categoria-be" class="categoria-card" data-astro-cid-5e2qsrcx> <div class="categoria-icon" data-astro-cid-5e2qsrcx>🚙</div> <h3 data-astro-cid-5e2qsrcx>Categoria BE</h3> <p data-astro-cid-5e2qsrcx>Autoturism cu remorcă peste 750 kg</p> <span class="see-more" data-astro-cid-5e2qsrcx>Vezi detalii →</span> </a> <a href="/categorii/categoria-c" class="categoria-card" data-astro-cid-5e2qsrcx> <div class="categoria-icon" data-astro-cid-5e2qsrcx>🚚</div> <h3 data-astro-cid-5e2qsrcx>Categoria C</h3> <p data-astro-cid-5e2qsrcx>Camioane și autovehicule grele</p> <span class="see-more" data-astro-cid-5e2qsrcx>Vezi detalii →</span> </a> <a href="/categorii/categoria-ce" class="categoria-card" data-astro-cid-5e2qsrcx> <div class="categoria-icon" data-astro-cid-5e2qsrcx>🚛</div> <h3 data-astro-cid-5e2qsrcx>Categoria CE</h3> <p data-astro-cid-5e2qsrcx>TIR-uri și ansambluri articulate</p> <span class="see-more" data-astro-cid-5e2qsrcx>Vezi detalii →</span> </a> <a href="/categorii/categoria-d" class="categoria-card" data-astro-cid-5e2qsrcx> <div class="categoria-icon" data-astro-cid-5e2qsrcx>🚌</div> <h3 data-astro-cid-5e2qsrcx>Categoria D</h3> <p data-astro-cid-5e2qsrcx>Autobuze și microbuze pentru persoane</p> <span class="see-more" data-astro-cid-5e2qsrcx>Vezi detalii →</span> </a> </div> </div> </section>  <section class="categorii-info" data-astro-cid-5e2qsrcx> <div class="container" data-astro-cid-5e2qsrcx> <div class="info-box" data-astro-cid-5e2qsrcx> <h2 data-astro-cid-5e2qsrcx>🎓 Nu știi ce categorie să alegi?</h2> <p data-astro-cid-5e2qsrcx>Suntem aici să te ajutăm! Contactează-ne pentru o consultație gratuită și îți vom recomanda categoria potrivită pentru nevoile tale.</p> <div class="info-cta" data-astro-cid-5e2qsrcx> <a href="tel:0744420905" class="btn-info" data-astro-cid-5e2qsrcx>📞 Sună: 0744 420 905</a> <a href="/#contact" class="btn-info btn-secondary" data-astro-cid-5e2qsrcx>✉️ Trimite Mesaj</a> </div> </div> </div> </section> ${renderComponent($$result2, "Footer", $$Footer, { "data-astro-cid-5e2qsrcx": true })} ${renderComponent($$result2, "WhatsAppButton", $$WhatsAppButton, { "data-astro-cid-5e2qsrcx": true })} ` })}  `;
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
