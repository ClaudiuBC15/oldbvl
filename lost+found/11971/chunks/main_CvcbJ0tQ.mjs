globalThis.process ??= {}; globalThis.process.env ??= {};
import { e as createComponent, f as createAstro, h as addAttribute, o as renderHead, p as renderSlot, r as renderTemplate } from './astro/server_BZ9jkM_5.mjs';
/* empty css                        */

const $$Astro = createAstro();
const $$Main = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Main;
  const { pageClass = "" } = Astro2.props;
  return renderTemplate`<html lang="ro"${addAttribute(pageClass, "class")}> <head><meta charset="utf-8"><link rel="icon" type="image/png" href="https://i.imgur.com/pzRXduP.png"><link rel="apple-touch-icon" href="https://i.imgur.com/pzRXduP.png"><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="generator"${addAttribute(Astro2.generator, "content")}><title>Școala de Șoferi Start Drive Suceava - Permis Auto Categorii B, C, CE</title><meta name="description" content="Școala de șoferi Start Drive din Suceava - Cursuri pentru permis auto categorii B, B1, BE, C, CE. Instructori experimentați, mașini moderne, rata de succes 85%. Înscrie-te acum!"><meta name="keywords" content="scoala soferi suceava, permis auto suceava, categoria b suceava, instructori auto suceava, start drive"><!-- Open Graph / Facebook --><meta property="og:type" content="website"><meta property="og:title" content="Școala de Șoferi | Start Drive BVL Suceava"><meta property="og:description" content="Obține-ți permisul auto cu încredere! Peste 500 de absolvenți fericiți. Cursuri pentru toate categoriile de permis."><meta property="og:image" content="https://i.imgur.com/pzRXduP.png"><!-- Twitter --><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="Școala de Șoferi Start Drive Suceava"><meta name="twitter:description" content="Obține-ți permisul auto cu încredere! Peste 500 de absolvenți fericiți."><meta name="twitter:image" content="https://i.imgur.com/pzRXduP.png"><!-- Google Fonts --><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Montserrat:wght@700;800;900&display=swap" rel="stylesheet">${renderHead()}</head> <body class="__DARK_MODE_CLASS__"> ${renderSlot($$result, $$slots["default"])}  <!-- Import driving-school.css separat pentru a avea prioritate maximă --> </body></html>`;
}, "/app/src/layouts/main.astro", void 0);

export { $$Main as $ };
