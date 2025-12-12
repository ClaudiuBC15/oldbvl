globalThis.process ??= {}; globalThis.process.env ??= {};
export { renderers } from '../../renderers.mjs';

const POST = async ({ request, locals }) => {
  try {
    const formData = await request.formData();
    const name = formData.get("name")?.toString() || "";
    const phone = formData.get("phone")?.toString() || "";
    const email = formData.get("email")?.toString() || "";
    const category = formData.get("category")?.toString() || "";
    const message = formData.get("message")?.toString() || "";
    if (!name || !phone || !category) {
      return new Response(
        JSON.stringify({
          success: false,
          error: "Numele, telefonul și categoria sunt obligatorii!"
        }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }
    const userAgent = request.headers.get("user-agent") || "";
    if (!userAgent || userAgent.toLowerCase().includes("bot")) {
      return new Response(
        JSON.stringify({
          success: false,
          error: "Submission invalid"
        }),
        { status: 403, headers: { "Content-Type": "application/json" } }
      );
    }
    const emailBody = `
📧 MESAJ NOU DE PE SITE - START DRIVE

👤 CONTACT:
Nume: ${name}
Telefon: ${phone}
Email: ${email || "Nu a fost furnizat"}

🚗 DETALII CURS:
Categorie permis: ${category}

💬 MESAJ:
${message || "Nu a fost furnizat mesaj suplimentar"}

---
📅 Data: ${(/* @__PURE__ */ new Date()).toLocaleString("ro-RO", { timeZone: "Europe/Bucharest" })}
🌐 User Agent: ${userAgent}
`.trim();
    const kvBinding = locals?.runtime?.env?.CONTACT_SUBMISSIONS;
    if (kvBinding) {
      const submissionId = `submission_${Date.now()}_${Math.random().toString(36).substring(7)}`;
      try {
        await kvBinding.put(
          submissionId,
          JSON.stringify({
            name,
            phone,
            email,
            category,
            message,
            timestamp: (/* @__PURE__ */ new Date()).toISOString(),
            userAgent
          }),
          { expirationTtl: 2592e3 }
          // Păstrează 30 de zile
        );
        console.log("✅ Saved to KV:", submissionId);
      } catch (kvError) {
        console.error("❌ KV save failed:", kvError);
      }
    }
    const emailBinding = locals?.runtime?.env?.EMAIL;
    if (emailBinding) {
      try {
        await emailBinding.send({
          from: "notificari@bvlauto.ro",
          // Trebuie verificat domeniul în Cloudflare
          to: "scoala.bvl@gmail.com",
          subject: `🚗 Cerere Nouă: ${category} - ${name}`,
          text: emailBody
        });
        console.log("✅ Email sent via Cloudflare");
      } catch (emailError) {
        console.error("❌ Email send failed:", emailError);
      }
    }
    return new Response(
      JSON.stringify({
        success: true,
        message: "Mulțumim pentru mesaj! Te vom contacta în maxim 24 de ore."
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "no-cache"
        }
      }
    );
  } catch (error) {
    console.error("❌ Contact form error:", error);
    return new Response(
      JSON.stringify({
        success: false,
        error: "A apărut o eroare. Te rugăm să ne suni direct la 0744 420 905."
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
