// Ponte fra il dominio del prodotto e il Worker dei backup.
// L'URL del Worker vive in TESTIMONE_API_URL (variabile di ambiente del progetto Pages):
// nel repository non deve comparire nessun identificativo personale.
export async function onRequest(context) {
  const { request, env } = context;
  const target = String((env && env.TESTIMONE_API_URL) || "").trim();
  if (!target) {
    return json(503, { ok: false, code: "proxy_not_configured", reason: "TESTIMONE_API_URL assente" });
  }
  let upstream;
  try {
    const inbound = new URL(request.url);
    upstream = new URL(inbound.pathname + inbound.search, target);
  } catch {
    return json(400, { ok: false, code: "bad_request", reason: "URL non valido" });
  }
  const headers = new Headers(request.headers);
  headers.delete("host");
  const init = { method: request.method, headers, redirect: "manual" };
  if (request.method !== "GET" && request.method !== "HEAD") {
    init.body = request.body;
  }
  try {
    const response = await fetch(upstream.toString(), init);
    const out = new Headers(response.headers);
    out.set("cache-control", "no-store");
    return new Response(response.body, { status: response.status, headers: out });
  } catch {
    return json(502, { ok: false, code: "upstream_unreachable", reason: "servizio non raggiungibile" });
  }
}

function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}
