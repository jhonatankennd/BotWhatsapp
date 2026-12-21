exports.handler = async (event) => {
  try {
    const { Blobs } = await import("@netlify/blobs");
    const store = Blobs.open ? await Blobs.open("telminha") : Blobs.getStore("telminha");

    if (event.httpMethod === "GET") {
      const v = await store.get("conv_telminha", { type: "json" });
      return { statusCode: 200, body: JSON.stringify(v || {}) };
    }
    if (event.httpMethod === "POST") {
      const dados = JSON.parse(event.body);
      if (store.setJSON) await store.setJSON("conv_telminha", dados);
      else await store.set("conv_telminha", JSON.stringify(dados));
      return { statusCode: 200, body: JSON.stringify({ ok: true }) };
    }
  } catch (e) {
    return { statusCode: 500, body: "ERRO: " + e.message };
  }
  return { statusCode: 405, body: "metodo" };
};
