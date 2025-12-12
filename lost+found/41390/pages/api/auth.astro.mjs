globalThis.process ??= {}; globalThis.process.env ??= {};
export { renderers } from '../../renderers.mjs';

const GET = async ({ url, redirect, locals }) => {
  const code = url.searchParams.get("code");
  if (!code) {
    return new Response("Missing authorization code", { status: 400 });
  }
  const clientId = locals?.runtime?.env?.OAUTH_CLIENT_ID || undefined                               ;
  const clientSecret = locals?.runtime?.env?.OAUTH_CLIENT_SECRET || undefined                                   ;
  if (!clientId || !clientSecret) {
    return new Response("OAuth not configured", { status: 500 });
  }
  try {
    const tokenResponse = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code
      })
    });
    const data = await tokenResponse.json();
    if (data.access_token) {
      return redirect(`/admin/#access_token=${data.access_token}&provider=github&invite_token=`);
    }
    return new Response("Authentication failed", { status: 401 });
  } catch (error) {
    console.error("OAuth error:", error);
    return new Response("Authentication error", { status: 500 });
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
