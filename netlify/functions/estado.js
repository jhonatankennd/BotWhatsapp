exports.handler = async (event) => {
  try {
    const { getStore } = await import("@netlify/blobs");
    const store = getStore("telminha");
    if (event.httpMethod === "GET") {
      const v = await store.get("conv_telminha", { type: "json" });
      return { statusCode: 200, body: JSON.stringify(v || {}) };
    }
    if (event.httpMethod === "POST") {
      const dados = JSON.parse(event.body);
      await store.setJSON("conv_telminha", dados);
      return { statusCode: 200, body: JSON.stringify({ ok: true }) };
    }
    return { statusCode: 405, body: "metodo" };
  } catch (e) {
    return { statusCode: 500, body: "ERRO: " + e.message };
  }
};
