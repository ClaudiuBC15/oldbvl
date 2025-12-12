globalThis.process ??= {}; globalThis.process.env ??= {};
import { e as createComponent, k as renderHead, l as renderScript, r as renderTemplate } from '../chunks/astro/server_D07mPrnP.mjs';
export { renderers } from '../renderers.mjs';

const $$Admin = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`<html lang="ro"> <head><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=/admin/"><title>Redirecting to Admin...</title>${renderHead()}</head> <body> <p>Redirecting to admin panel...</p> ${renderScript($$result, "/app/src/pages/admin.astro?astro&type=script&index=0&lang.ts")} </body> </html>`;
}, "/app/src/pages/admin.astro", void 0);

const $$file = "/app/src/pages/admin.astro";
const $$url = "/admin";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Admin,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
