exports.handler = async (event) => {
  try {
    const { Blobs } = await import("@netlify/blobs");
    const store = new Blobs("telminha", {
      siteID: process.env.SITE_ID,
      token: process.env.NETLIFY_BLOBS_TOKEN || process.env.NETLIFY_API_TOKEN,
      region: "us-east-1"
    });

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
