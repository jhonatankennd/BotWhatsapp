exports.handler = async (event) => {
  try {
    const b = await import("@netlify/blobs");
    const getStore = b.getStore || (b.default && b.default.getStore);
    const store = getStore("telminha");

    if (event.httpMethod === "GET") {
      const v = await store.get("conv_telminha", { type: "json" });
      return { statusCode: 200, body: JSON.stringify(v || {}) };
    }
    if (event.httpMethod === "POST") {
      await store.setJSON("conv_telminha", JSON.parse(event.body));
      return { statusCode: 200, body: JSON.stringify({ ok: true }) };
    }
  } catch (e) {
    return { statusCode: 500, body: "ERRO: " + e.message };
  }
  return { statusCode: 405, body: "metodo" };
};
