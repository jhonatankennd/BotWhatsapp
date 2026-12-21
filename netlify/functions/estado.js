exports.handler = async (event) => {
  try {
    const { Blobs } = await import("@netlify/blobs");
    const metodos = Object.getOwnPropertyNames(Blobs.prototype || {});
    const estaticos = Object.getOwnPropertyNames(Blobs);
    return { statusCode: 200, body: "PROTO: " + metodos.join(", ") + " | ESTATICOS: " + estaticos.join(", ") };
  } catch (e) {
    return { statusCode: 500, body: "ERRO: " + e.message };
  }
};
