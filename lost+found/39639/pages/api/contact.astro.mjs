globalThis.process ??= {}; globalThis.process.env ??= {};
export { renderers } from '../../renderers.mjs';

const POST = async ({ request }) => {
  try {
    const formData = await request.formData();
    const name = formData.get("name")?.toString() || "";
    const phone = formData.get("phone")?.toString() || "";
    const email = formData.get("email")?.toString() || "";
    const category = formData.get("category")?.toString() || "";
    const message = formData.get("message")?.toString() || "";
    if (!name || !phone || !category) {
      return new Response(
        JSON.stringify({ success: false, message: "Te rugăm completează toate câmpurile obligatorii!" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }
    const zapierUrl = "https://hooks.zapier.com/hooks/catch/20589556/24f3gej";
    const response = await fetch(zapierUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        phone,
        email: email || "Nu a furnizat email",
        category,
        message: message || "Nu a lăsat mesaj",
        data: (/* @__PURE__ */ new Date()).toLocaleString("ro-RO", { timeZone: "Europe/Bucharest" })
      })
    });
    if (!response.ok) {
      throw new Error("Zapier error");
    }
    return new Response(
      JSON.stringify({
        success: true,
        message: "✅ Mulțumim! Cererea ta a fost trimisă cu succes. Te vom contacta în maxim 24 de ore!"
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return new Response(
      JSON.stringify({
        success: false,
        message: "❌ Eroare la trimitere. Te rugăm sună direct la 0744 420 905."
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
