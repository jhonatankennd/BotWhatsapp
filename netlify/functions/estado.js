import { db } from "@netlify/db";

export default async (req) => {
  const { data } = await db.query('select * from estado where chave = $1', ['conv_telminha']);
  if (req.method === "GET") {
    const row = data?.[0];
    return Response.json(row?.valor || {});
  }
  if (req.method === "POST") {
    const body = await req.json();
    await db.query('insert into estado (chave, valor) values ($1, $2) on conflict (chave) do update set valor = $2', ['conv_telminha', body]);
    return Response.json({ ok: true });
  }
  return Response.json({ erro: "método" }, { status: 405 });
};
