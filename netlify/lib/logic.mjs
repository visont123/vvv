// Reglas de la liga. Sin dependencias: se puede probar con Node solo.
// Los datos iniciales salen de la página original; después se guardan en Netlify Blobs.

export const DEFAULT_DATA = {
  "temporada": 5,
  "equipos": [
    {
      "n": "Estudiantes",
      "pj": 0,
      "g": 0,
      "e": 0,
      "p": 0,
      "gf": 0,
      "gc": 0
    },
    {
      "n": "San Lorenzo",
      "pj": 0,
      "g": 0,
      "e": 0,
      "p": 0,
      "gf": 0,
      "gc": 0
    },
    {
      "n": "Boca Juniors",
      "pj": 0,
      "g": 0,
      "e": 0,
      "p": 0,
      "gf": 0,
      "gc": 0
    },
    {
      "n": "Vélez Sarsfield",
      "pj": 0,
      "g": 0,
      "e": 0,
      "p": 0,
      "gf": 0,
      "gc": 0
    }
  ],
  "ediciones": {
    "1": [
      {
        "n": "Gimnasia",
        "pj": 16,
        "gf": 30,
        "gc": 11,
        "g": 5,
        "p": 3,
        "e": 4,
        "dg": 18,
        "pts": 33
      },
      {
        "n": "San Lorenzo",
        "pj": 16,
        "gf": 25,
        "gc": 15,
        "g": 9,
        "p": 2,
        "e": 3,
        "dg": 9,
        "pts": 31
      },
      {
        "n": "Estudiantes",
        "pj": 16,
        "gf": 9,
        "gc": 5,
        "g": 5,
        "p": 3,
        "e": 4,
        "dg": 5,
        "pts": 26
      },
      {
        "n": "Boca Juniors",
        "pj": 16,
        "gf": 11,
        "gc": 30,
        "g": 1,
        "p": 8,
        "e": 4,
        "dg": -23,
        "pts": 7
      }
    ],
    "2": [
      {
        "n": "Gimnasia",
        "pj": 15,
        "gf": 27,
        "gc": 15,
        "g": 7,
        "p": 2,
        "e": 3,
        "dg": 7,
        "pts": 36
      },
      {
        "n": "Estudiantes",
        "pj": 18,
        "gf": 15,
        "gc": 12,
        "g": 3,
        "p": 3,
        "e": 5,
        "dg": 8,
        "pts": 27
      },
      {
        "n": "San Lorenzo",
        "pj": 18,
        "gf": 22,
        "gc": 25,
        "g": 4,
        "p": 6,
        "e": 3,
        "dg": 2,
        "pts": 21
      },
      {
        "n": "Vélez Sarsfield",
        "pj": 18,
        "gf": 26,
        "gc": 29,
        "g": 4,
        "p": 6,
        "e": 2,
        "dg": -9,
        "pts": 18
      }
    ],
    "3": [
      {
        "n": "San Lorenzo",
        "pj": 18,
        "gf": 44,
        "gc": 30,
        "g": 11,
        "p": 2,
        "e": 5,
        "dg": 24,
        "pts": 38
      },
      {
        "n": "Estudiantes",
        "pj": 18,
        "gf": 31,
        "gc": 25,
        "g": 8,
        "p": 6,
        "e": 3,
        "dg": 6,
        "pts": 30
      },
      {
        "n": "Vélez Sarsfield",
        "pj": 18,
        "gf": 33,
        "gc": 36,
        "g": 5,
        "p": 9,
        "e": 4,
        "dg": -3,
        "pts": 18
      },
      {
        "n": "Boca Juniors",
        "pj": 18,
        "gf": 27,
        "gc": 45,
        "g": 2,
        "p": 10,
        "e": 6,
        "dg": -17,
        "pts": 12
      }
    ],
    "4": [
      {
        "n": "Estudiantes",
        "pj": 18,
        "gf": 42,
        "gc": 24,
        "g": 10,
        "p": 3,
        "e": 5,
        "dg": 18,
        "pts": 35
      },
      {
        "n": "San Lorenzo",
        "pj": 18,
        "gf": 46,
        "gc": 32,
        "g": 9,
        "p": 4,
        "e": 5,
        "dg": 14,
        "pts": 29
      },
      {
        "n": "Boca Juniors",
        "pj": 18,
        "gf": 30,
        "gc": 47,
        "g": 6,
        "p": 10,
        "e": 4,
        "dg": -17,
        "pts": 16
      },
      {
        "n": "Vélez Sarsfield",
        "pj": 18,
        "gf": 24,
        "gc": 38,
        "g": 3,
        "p": 9,
        "e": 6,
        "dg": -14,
        "pts": 14
      }
    ]
  },
  "goleadores": {
    "2": [
      {
        "n": "Calderon",
        "g": 7
      },
      {
        "n": "Pavone",
        "g": 6
      },
      {
        "n": "Maggiolo",
        "g": 6
      }
    ],
    "3": [
      {
        "n": "Pavone",
        "g": 12
      },
      {
        "n": "Calderon",
        "g": 6
      },
      {
        "n": "Maggiolo",
        "g": 2
      }
    ],
    "4": [
      {
        "n": "Pavone",
        "g": 9
      },
      {
        "n": "Calderon",
        "g": 9
      },
      {
        "n": "Luguercio",
        "g": 7
      }
    ],
    "5": []
  },
  "ultimo": {
    "torneo": "Supercopa",
    "fecha": "",
    "local": "Estudiantes",
    "visitante": "San Lorenzo",
    "gl": 4,
    "gv": 3,
    "goles": ""
  },
  "titulos": [
    {
      "n": "Copa PES 6",
      "img": "img/copa-pes6.png",
      "ed": [
        1,
        2,
        4
      ],
      "id": "copa"
    },
    {
      "n": "Supercopa",
      "img": "img/supercopa.png",
      "ed": [
        1,
        2,
        4
      ],
      "id": "supercopa"
    },
    {
      "n": "Liga PES 6",
      "img": "img/liga-pes6.png",
      "ed": [
        4
      ],
      "id": "liga"
    }
  ]
};

DEFAULT_DATA.proximo = null;

const TIPOS = { liga: "Liga PES 6", copa: "Copa PES 6", supercopa: "Supercopa", amistoso: "Amistoso" };
const US = "estudiantes";

function fail(msg) { throw new Error(msg); }

function int(v, nombre, min = 0, max = 999) {
  if (v === "" || v === null || v === undefined) fail(`${nombre}: falta completar`);
  const n = Number(v);
  if (!Number.isInteger(n) || n < min || n > max) fail(`${nombre}: ingresá un número entero entre ${min} y ${max}`);
  return n;
}

function texto(v, nombre, max = 60) {
  const s = String(v ?? "").trim();
  if (!s) fail(`${nombre}: no puede estar vacío`);
  if (s.length > max) fail(`${nombre}: máximo ${max} caracteres`);
  return s;
}

function textoOpcional(v, nombre, max) {
  const s = String(v ?? "").trim();
  if (s.length > max) fail(`${nombre}: máximo ${max} caracteres`);
  return s;
}

function puntos(t) { return t.g * 3 + t.e; }

function filaArchivada(t) {
  return { n: t.n, pj: t.pj, gf: t.gf, gc: t.gc, g: t.g, p: t.p, e: t.e, dg: t.gf - t.gc, pts: puntos(t) };
}

function cargarResultado(d, p) {
  if (!TIPOS[p.tipo]) fail("Elegí el tipo de partido");
  const local = texto(p.local, "Local");
  const visitante = texto(p.visitante, "Visitante");
  if (local === visitante) fail("El local y el visitante tienen que ser distintos");
  const L = d.equipos.find((t) => t.n === local);
  const V = d.equipos.find((t) => t.n === visitante);
  if (!L || !V) fail("Equipo desconocido");
  const gl = int(p.gl, "Goles del local", 0, 99);
  const gv = int(p.gv, "Goles del visitante", 0, 99);
  const fecha = textoOpcional(p.fecha, "Fecha", 40);
  const goles = textoOpcional(p.goles, "Detalle de goles", 200);

  if (p.tipo === "liga") {
    L.pj += 1; V.pj += 1;
    L.gf += gl; L.gc += gv;
    V.gf += gv; V.gc += gl;
    if (gl > gv) { L.g += 1; V.p += 1; }
    else if (gl < gv) { V.g += 1; L.p += 1; }
    else { L.e += 1; V.e += 1; }
  }
  // "Último partido" muestra solo partidos de Estudiantes.
  if (local.toLowerCase() === US || visitante.toLowerCase() === US) {
    d.ultimo = { torneo: TIPOS[p.tipo], fecha, local, visitante, gl, gv, goles };
    const rival = local.toLowerCase() === US ? visitante : local;
    if (d.proximo && d.proximo.rival === rival && d.proximo.torneo === TIPOS[p.tipo]) d.proximo = null;
  }
  return d;
}

function editarTabla(d, p) {
  if (!Array.isArray(p.equipos)) fail("Falta la lista de equipos");
  if (p.equipos.length < 2 || p.equipos.length > 12) fail("La tabla tiene que tener entre 2 y 12 equipos");
  const vistos = new Set();
  d.equipos = p.equipos.map((t, i) => {
    const n = texto(t.n, `Equipo ${i + 1}`);
    if (vistos.has(n.toLowerCase())) fail(`El equipo "${n}" está repetido`);
    vistos.add(n.toLowerCase());
    return {
      n,
      pj: int(t.pj, `${n}: PJ`), g: int(t.g, `${n}: G`), e: int(t.e, `${n}: E`),
      p: int(t.p, `${n}: P`), gf: int(t.gf, `${n}: GF`), gc: int(t.gc, `${n}: GC`),
    };
  });
  return d;
}

function editarGoleadores(d, p) {
  const ed = int(p.edicion, "Edición", 1, d.temporada);
  if (!Array.isArray(p.lista)) fail("Falta la lista de goleadores");
  if (p.lista.length > 20) fail("Máximo 20 goleadores por edición");
  const lista = p.lista.map((s, i) => ({ n: texto(s.n, `Goleador ${i + 1}`), g: int(s.g, `Goles de ${String(s.n || "").trim() || "goleador " + (i + 1)}`, 0, 99) }));
  lista.sort((a, b) => b.g - a.g); // estable: los empates mantienen el orden cargado
  d.goleadores[String(ed)] = lista;
  return d;
}

function editarTitulos(d, p) {
  if (!Array.isArray(p.titulos)) fail("Falta la lista de títulos");
  for (const t of p.titulos) {
    const destino = d.titulos.find((x) => x.id === t.id);
    if (!destino) fail("Título desconocido");
    if (!Array.isArray(t.ed)) fail("Ediciones inválidas");
    const eds = [...new Set(t.ed.map((e) => int(e, `Edición de ${destino.n}`, 1, d.temporada)))].sort((a, b) => a - b);
    destino.ed = eds;
  }
  return d;
}

function programarProximo(d, p) {
  const nombre = String(p.rival ?? "").trim();
  if (!nombre) { d.proximo = null; return d; } // sin rival: se quita el anuncio
  const rival = d.equipos.find((t) => t.n === nombre);
  if (!rival) fail("Equipo desconocido");
  if (rival.n.toLowerCase() === US) fail("El rival tiene que ser otro equipo");
  if (!TIPOS[p.tipo]) fail("Elegí el tipo de partido");
  d.proximo = { rival: rival.n, torneo: TIPOS[p.tipo], fecha: textoOpcional(p.fecha, "Fecha y hora", 60) };
  return d;
}

function terminarTemporada(d) {
  const filas = d.equipos.map(filaArchivada).sort(
    (a, b) => b.pts - a.pts || b.dg - a.dg || b.gf - a.gf || a.n.localeCompare(b.n)
  );
  d.ediciones[String(d.temporada)] = filas;
  if (!d.goleadores[String(d.temporada)]) d.goleadores[String(d.temporada)] = [];
  d.temporada += 1;
  d.equipos = d.equipos.map((t) => ({ n: t.n, pj: 0, g: 0, e: 0, p: 0, gf: 0, gc: 0 }));
  d.goleadores[String(d.temporada)] = [];
  d.proximo = null;
  return d;
}

const ACCIONES = {
  result: cargarResultado,
  table: editarTabla,
  scorers: editarGoleadores,
  titles: editarTitulos,
  next: programarProximo,
  close: terminarTemporada,
};

// Recibe los datos actuales, aplica una acción validada y devuelve los datos nuevos.
export function applyAction(actual, accion, payload) {
  const fn = ACCIONES[accion];
  if (!fn) fail("Acción desconocida");
  const copia = structuredClone(actual);
  return fn(copia, payload || {});
}

export function datosValidos(d) {
  return !!d && Array.isArray(d.equipos) && d.ediciones && d.goleadores && Array.isArray(d.titulos) && Number.isInteger(d.temporada);
}
