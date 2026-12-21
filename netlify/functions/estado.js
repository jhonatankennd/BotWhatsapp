export default async (req, context) => {
  const store = context.blobs;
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

export const config = { path: "/api/estado" };
