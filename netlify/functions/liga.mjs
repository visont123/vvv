// API de la liga: GET devuelve los datos, POST (con contraseña) los modifica.
// Los datos se guardan en Netlify Blobs, que ya viene incluido en el sitio.
import { getStore } from "@netlify/blobs";
import { createHash, timingSafeEqual } from "node:crypto";
import { DEFAULT_DATA, applyAction, datosValidos } from "../lib/logic.mjs";

export const config = { path: "/api/liga" };

const CABECERAS = { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" };
const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: CABECERAS });

function hash(s) { return createHash("sha256").update(String(s)).digest(); }
function mismaClave(a, b) { return timingSafeEqual(hash(a), hash(b)); }
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

export default async (req) => {
  const store = getStore("liga");

  if (req.method === "GET") {
    const guardado = await store.get("data", { type: "json" });
    return json(datosValidos(guardado) ? guardado : DEFAULT_DATA);
  }

  if (req.method !== "POST") return json({ error: "Método no permitido" }, 405);

  const clave = process.env.ADMIN_PASSWORD;
  if (!clave) return json({ error: "Falta configurar la variable ADMIN_PASSWORD en Netlify" }, 500);

  let cuerpo;
  try {
    const texto = await req.text();
    if (texto.length > 50000) return json({ error: "El pedido es demasiado grande" }, 413);
    cuerpo = JSON.parse(texto);
  } catch {
    return json({ error: "Pedido inválido" }, 400);
  }

  if (!mismaClave(cuerpo.password ?? "", clave)) {
    await espera(600); // frena los intentos repetidos
    return json({ error: "Contraseña incorrecta" }, 401);
  }
  if (cuerpo.action === "login") return json({ ok: true });

  const guardado = await store.get("data", { type: "json" });
  const actual = datosValidos(guardado) ? guardado : structuredClone(DEFAULT_DATA);
  try {
    const nuevo = applyAction(actual, cuerpo.action, cuerpo.payload);
    await store.setJSON("data", nuevo);
    return json(nuevo);
  } catch (e) {
    return json({ error: e.message }, 400);
  }
};
