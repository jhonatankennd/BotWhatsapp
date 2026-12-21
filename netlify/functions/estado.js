import { getStore } from "@netlify/blobs";

export default async (req) => {
  const store = getStore("telminha");
  const chave = "conv_telminha";

  if (req.method === "GET") {
    const v = await store.get(chave, { type: "json" });
    return Response.json(v || {});
  }
  if (req.method === "POST") {
    const body = await req.json();
    await store.setJSON(chave, body);
    return Response.json({ ok: true });
  }
  return Response.json({ erro: "metodo" }, { status: 405 });
};
