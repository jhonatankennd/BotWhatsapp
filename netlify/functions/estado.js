import { eq } from 'drizzle-orm';
import { db } from '../../db/index.js';
import { estado } from '../../db/schema.js';

export default async function handler(request) {
  const chave = 'conv_telminha';
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Cache-Control': 'no-store',
  };

  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers });
  }

  if (request.method !== 'GET' && request.method !== 'POST') {
    return Response.json({ erro: 'Método não permitido.' }, {
      status: 405,
      headers: { ...headers, Allow: 'GET, POST, OPTIONS' },
    });
  }

  let valor;
  if (request.method === 'POST') {
    try {
      valor = await request.json();
    } catch {
      return Response.json({ erro: 'JSON inválido.' }, { status: 400, headers });
    }
  }

  try {
    if (request.method === 'GET') {
      const [registro] = await db.select({ valor: estado.valor })
        .from(estado)
        .where(eq(estado.chave, chave));
      return Response.json(registro ? registro.valor : {}, { headers });
    }

    await db.insert(estado).values({ chave, valor })
      .onConflictDoUpdate({ target: estado.chave, set: { valor } });
    return Response.json({ ok: true }, { headers });
  } catch {
    return Response.json({ erro: 'Falha ao acessar o estado.' }, { status: 500, headers });
  }
}
