const { getStore } = require("@netlify/blobs");

const store = () => getStore({
  name: "zap_estado",
  siteID: "9f2bd5a1-8b2c-4e8b-9f4a-0e7d7c1a6b3a",
  token: process.env.NETLIFY_TOKEN
});

exports.handler = async (event) => {
  try {
    if (event.httpMethod === "GET") {
      const v = await store().get("estado", { type: "json" });
      return { statusCode: 200, headers: { "Content-Type": "application/json" }, body: JSON.stringify(v || {}) };
    }
    if (event.httpMethod === "POST") {
      const dados = JSON.parse(event.body || "{}");
      await store().setJSON("estado", dados);
      return { statusCode: 200, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ok: true }) };
    }
    return { statusCode: 405, body: "método não permitido" };
  } catch (e) {
    return { statusCode: 500, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ok: false, erro: e.message }) };
  }
};
