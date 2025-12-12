var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// _worker.js/index.js
import { renderers } from "./renderers.mjs";
import { c as createExports, s as serverEntrypointModule } from "./chunks/_@astrojs-ssr-adapter_CKR5C1pc.mjs";
import { manifest } from "./manifest_DLXpWNQl.mjs";
globalThis.process ??= {};
globalThis.process.env ??= {};
var serverIslandMap = /* @__PURE__ */ new Map();
var _page0 = /* @__PURE__ */ __name(() => import("./pages/_image.astro.mjs"), "_page0");
var _page1 = /* @__PURE__ */ __name(() => import("./pages/api/contact.astro.mjs"), "_page1");
var _page2 = /* @__PURE__ */ __name(() => import("./pages/api/figma/_filekey_.astro.mjs"), "_page2");
var _page3 = /* @__PURE__ */ __name(() => import("./pages/api/reviews/google.astro.mjs"), "_page3");
var _page4 = /* @__PURE__ */ __name(() => import("./pages/blog.astro.mjs"), "_page4");
var _page5 = /* @__PURE__ */ __name(() => import("./pages/categorii/categoria-b.astro.mjs"), "_page5");
var _page6 = /* @__PURE__ */ __name(() => import("./pages/categorii/categoria-b1.astro.mjs"), "_page6");
var _page7 = /* @__PURE__ */ __name(() => import("./pages/categorii/categoria-be.astro.mjs"), "_page7");
var _page8 = /* @__PURE__ */ __name(() => import("./pages/categorii/categoria-c.astro.mjs"), "_page8");
var _page9 = /* @__PURE__ */ __name(() => import("./pages/categorii/categoria-ce.astro.mjs"), "_page9");
var _page10 = /* @__PURE__ */ __name(() => import("./pages/categorii/categoria-d.astro.mjs"), "_page10");
var _page11 = /* @__PURE__ */ __name(() => import("./pages/categorii.astro.mjs"), "_page11");
var _page12 = /* @__PURE__ */ __name(() => import("./pages/despre/echipa-noastra.astro.mjs"), "_page12");
var _page13 = /* @__PURE__ */ __name(() => import("./pages/despre/flota.astro.mjs"), "_page13");
var _page14 = /* @__PURE__ */ __name(() => import("./pages/despre/poveste.astro.mjs"), "_page14");
var _page15 = /* @__PURE__ */ __name(() => import("./pages/despre/sediul-nostru.astro.mjs"), "_page15");
var _page16 = /* @__PURE__ */ __name(() => import("./pages/faq.astro.mjs"), "_page16");
var _page17 = /* @__PURE__ */ __name(() => import("./pages/galerie.astro.mjs"), "_page17");
var _page18 = /* @__PURE__ */ __name(() => import("./pages/index_base.astro.mjs"), "_page18");
var _page19 = /* @__PURE__ */ __name(() => import("./pages/politica-confidentialitate.astro.mjs"), "_page19");
var _page20 = /* @__PURE__ */ __name(() => import("./pages/termeni-conditii.astro.mjs"), "_page20");
var _page21 = /* @__PURE__ */ __name(() => import("./pages/index.astro.mjs"), "_page21");
var pageMap = /* @__PURE__ */ new Map([
  ["node_modules/@astrojs/cloudflare/dist/entrypoints/image-endpoint.js", _page0],
  ["src/pages/api/contact.ts", _page1],
  ["src/pages/api/figma/[fileKey].ts", _page2],
  ["src/pages/api/reviews/google.ts", _page3],
  ["src/pages/blog.astro", _page4],
  ["src/pages/categorii/categoria-b.astro", _page5],
  ["src/pages/categorii/categoria-b1.astro", _page6],
  ["src/pages/categorii/categoria-be.astro", _page7],
  ["src/pages/categorii/categoria-c.astro", _page8],
  ["src/pages/categorii/categoria-ce.astro", _page9],
  ["src/pages/categorii/categoria-d.astro", _page10],
  ["src/pages/categorii.astro", _page11],
  ["src/pages/despre/echipa-noastra.astro", _page12],
  ["src/pages/despre/flota.astro", _page13],
  ["src/pages/despre/poveste.astro", _page14],
  ["src/pages/despre/sediul-nostru.astro", _page15],
  ["src/pages/faq.astro", _page16],
  ["src/pages/galerie.astro", _page17],
  ["src/pages/index_base.astro", _page18],
  ["src/pages/politica-confidentialitate.astro", _page19],
  ["src/pages/termeni-conditii.astro", _page20],
  ["src/pages/index.astro", _page21]
]);
var _manifest = Object.assign(manifest, {
  pageMap,
  serverIslandMap,
  renderers,
  actions: /* @__PURE__ */ __name(() => import("./_noop-actions.mjs"), "actions"),
  middleware: /* @__PURE__ */ __name(() => import("./_astro-internal_middleware.mjs"), "middleware")
});
var _args = void 0;
var _exports = createExports(_manifest);
var __astrojsSsrVirtualEntry = _exports.default;
var _start = "start";
if (Object.prototype.hasOwnProperty.call(serverEntrypointModule, _start)) {
  serverEntrypointModule[_start](_manifest, _args);
}
export {
  __astrojsSsrVirtualEntry as default,
  pageMap
};
//# sourceMappingURL=bundledWorker-0.24014500465673927.mjs.map
