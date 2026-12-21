const CHAVE = "conv_telminha";
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

function json(obj, status = 200){
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "Content-Type": "application/json", ...CORS }
  });
}

export default async (req) => {
  if (req.method === "OPTIONS") return new Response("", { status: 204, headers: CORS });

  const { getStore } = await import("@netlify/blobs");
  const store = getStore("telminha");

  if (req.method === "GET") {
    const v = await store.get(CHAVE, { type: "json" });
    return json(v || {});
  }

  if (req.method === "POST") {
    const body = await req.json();
    await store.setJSON(CHAVE, body);
    return json({ ok: true });
  }

  return json({ erro: "método" }, 405);
};
