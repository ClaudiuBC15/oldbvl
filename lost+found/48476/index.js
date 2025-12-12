globalThis.process ??= {}; globalThis.process.env ??= {};
import { renderers } from './renderers.mjs';
import { c as createExports, s as serverEntrypointModule } from './chunks/_@astrojs-ssr-adapter_BW7RjXMG.mjs';
import { manifest } from './manifest_DcA6m5eK.mjs';

const serverIslandMap = new Map();;

const _page0 = () => import('./pages/_image.astro.mjs');
const _page1 = () => import('./pages/admin.astro.mjs');
const _page2 = () => import('./pages/api/auth.astro.mjs');
const _page3 = () => import('./pages/api/contact.astro.mjs');
const _page4 = () => import('./pages/api/figma/_filekey_.astro.mjs');
const _page5 = () => import('./pages/api/reviews/google.astro.mjs');
const _page6 = () => import('./pages/blog.astro.mjs');
const _page7 = () => import('./pages/categorii/categoria-b.astro.mjs');
const _page8 = () => import('./pages/categorii/categoria-b-extins.astro.mjs');
const _page9 = () => import('./pages/categorii/categoria-b1.astro.mjs');
const _page10 = () => import('./pages/categorii/categoria-be.astro.mjs');
const _page11 = () => import('./pages/categorii/categoria-c.astro.mjs');
const _page12 = () => import('./pages/categorii/categoria-ce.astro.mjs');
const _page13 = () => import('./pages/categorii/categoria-d.astro.mjs');
const _page14 = () => import('./pages/categorii.astro.mjs');
const _page15 = () => import('./pages/despre/echipa-noastra.astro.mjs');
const _page16 = () => import('./pages/despre/flota.astro.mjs');
const _page17 = () => import('./pages/despre/poveste.astro.mjs');
const _page18 = () => import('./pages/despre/sediul-nostru.astro.mjs');
const _page19 = () => import('./pages/faq.astro.mjs');
const _page20 = () => import('./pages/galerie.astro.mjs');
const _page21 = () => import('./pages/index_base.astro.mjs');
const _page22 = () => import('./pages/politica-confidentialitate.astro.mjs');
const _page23 = () => import('./pages/termeni-conditii.astro.mjs');
const _page24 = () => import('./pages/index.astro.mjs');
const pageMap = new Map([
    ["node_modules/@astrojs/cloudflare/dist/entrypoints/image-endpoint.js", _page0],
    ["src/pages/admin.astro", _page1],
    ["src/pages/api/auth.ts", _page2],
    ["src/pages/api/contact.ts", _page3],
    ["src/pages/api/figma/[fileKey].ts", _page4],
    ["src/pages/api/reviews/google.ts", _page5],
    ["src/pages/blog.astro", _page6],
    ["src/pages/categorii/categoria-b.astro", _page7],
    ["src/pages/categorii/categoria-b-extins.astro", _page8],
    ["src/pages/categorii/categoria-b1.astro", _page9],
    ["src/pages/categorii/categoria-be.astro", _page10],
    ["src/pages/categorii/categoria-c.astro", _page11],
    ["src/pages/categorii/categoria-ce.astro", _page12],
    ["src/pages/categorii/categoria-d.astro", _page13],
    ["src/pages/categorii.astro", _page14],
    ["src/pages/despre/echipa-noastra.astro", _page15],
    ["src/pages/despre/flota.astro", _page16],
    ["src/pages/despre/poveste.astro", _page17],
    ["src/pages/despre/sediul-nostru.astro", _page18],
    ["src/pages/faq.astro", _page19],
    ["src/pages/galerie.astro", _page20],
    ["src/pages/index_base.astro", _page21],
    ["src/pages/politica-confidentialitate.astro", _page22],
    ["src/pages/termeni-conditii.astro", _page23],
    ["src/pages/index.astro", _page24]
]);

const _manifest = Object.assign(manifest, {
    pageMap,
    serverIslandMap,
    renderers,
    actions: () => import('./_noop-actions.mjs'),
    middleware: () => import('./_astro-internal_middleware.mjs')
});
const _args = undefined;
const _exports = createExports(_manifest);
const __astrojsSsrVirtualEntry = _exports.default;
const _start = 'start';
if (Object.prototype.hasOwnProperty.call(serverEntrypointModule, _start)) {
	serverEntrypointModule[_start](_manifest, _args);
}

export { __astrojsSsrVirtualEntry as default, pageMap };
