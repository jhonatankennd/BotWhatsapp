exports.handler = async (event) => {
  try {
    const b = await import("@netlify/blobs");
    const lista = "CHAVES: " + Object.keys(b).join(", ");
    const m = b.default || {};
    return { statusCode: 200, body: lista + " | DEFAULT: " + Object.keys(m).join(", ") };
  } catch (e) {
    return { statusCode: 500, body: "ERRO: " + e.message };
  }
};
