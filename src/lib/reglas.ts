/**
 * Reglas de cálculo del panel, sin consultas: se pueden probar por separado.
 * Los porcentajes se comparan sin redondear; solo se redondean al mostrarlos.
 */

export type Categoria = "SUPERSTAR" | "GREAT" | "BAD";

/** Valor numérico real o null (nunca convierte vacío en 0). */
export function notaValida(valor: unknown): number | null {
  if (valor === null || valor === undefined || valor === "") return null;
  const n = typeof valor === "number" ? valor : Number(valor);
  return Number.isFinite(n) ? n : null;
}

/** Promedio de QA: excluye notas vacías. Sin notas válidas devuelve null ("Sin datos"). */
export function promedioQa(notas: unknown[]): number | null {
  const validas = notas.map(notaValida).filter((n): n is number => n !== null);
  if (!validas.length) return null;
  return validas.reduce((a, b) => a + b, 0) / validas.length;
}

/**
 * Promedio QA de un mes: si el archivo trajo el PROM FINAL oficial (COACHES TRACK),
 * se usa ese valor; si no, el promedio de las notas.
 */
export function promedioQaMes(filas: { nota_final: unknown; prom_final?: unknown }[]): number | null {
  for (const f of filas) {
    const oficial = notaValida(f.prom_final);
    if (oficial !== null) return oficial;
  }
  return promedioQa(filas.map((f) => f.nota_final));
}

export function fraseQa(promedio: number | null): string | null {
  if (promedio === null) return null;
  if (promedio >= 10) return "Excellente Plus!";
  if (promedio >= 9) return "Excelent!";
  if (promedio >= 8) return "Great Job!";
  if (promedio >= 7) return "Almost There";
  return "Needs Improvement";
}

export function rangoQa(promedio: number | null): number | null {
  if (promedio === null) return null;
  if (promedio >= 10) return 5;
  if (promedio >= 9) return 4;
  if (promedio >= 8) return 3;
  if (promedio >= 7) return 2;
  return 1;
}

/** Umbrales de QA (handoff C7): < 7.5 bloqueo, 7.5 a < 7.8 advertencia. */
export const QA_BLOQUEO = 7.5;
export const QA_ADVERTENCIA = 7.8;

export interface RespuestaDsat {
  aplica_coach: string | null;
  tenure_aplica: string | null;
  coach_score: unknown;
}

/** El coach lleva más de 1 semana en la clase ("Más de 1 Semana"). */
export const esMasDeUnaSemana = (t: string | null) =>
  (t ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ") === "mas de 1 semana";

/**
 * Una encuesta cuenta para DSAT cuando "Aplica Coach" está en blanco, el coach
 * lleva más de 1 semana en la clase y tiene nota.
 */
export const cuentaDsat = (r: RespuestaDsat) =>
  !(r.aplica_coach ?? "").trim() &&
  esMasDeUnaSemana(r.tenure_aplica) &&
  notaValida(r.coach_score) !== null;

/** DSAT = encuestas que cuentan con nota <= 8 / encuestas que cuentan. */
export function calcularDsat(respuestas: RespuestaDsat[]) {
  const cuentan = respuestas.filter(cuentaDsat);
  const denominador = cuentan.length;
  const numerador = cuentan.filter((r) => (notaValida(r.coach_score) as number) <= 8).length;
  return {
    numerador,
    denominador,
    porcentaje: denominador === 0 ? null : (numerador * 100) / denominador,
  };
}

/** Categoría por DSAT. Umbrales en porcentaje (6 = 6%). */
export function categoriaDsat(
  porcentaje: number | null,
  superstar: number,
  great: number,
): Categoria | null {
  if (porcentaje === null) return null;
  if (porcentaje <= superstar) return "SUPERSTAR";
  if (porcentaje <= great) return "GREAT";
  return "BAD";
}

/** Redondeo solo para mostrar. */
export const redondear2 = (n: number | null) => (n === null ? null : Math.round(n * 100) / 100);

/**
 * Regla única de incidencias para alertas y tarjetas (handoff del sitio
 * original): más de 3 días es crítico; exactamente 3 es advertencia.
 * Su efecto sobre el pago sigue pendiente de confirmación.
 */
export const INCIDENCIAS_LIMITE = 3;

export type Alerta = { tono: "critico" | "aviso" | "ok"; texto: string };

export function alertasPanel(entrada: {
  hayDatos: boolean;
  incidencias: number;
  qaBloqueado: boolean;
  qaAdvertencia: boolean;
}): Alerta[] {
  if (!entrada.hayDatos) return [{ tono: "aviso", texto: "No data for this quarter yet." }];
  const alertas: Alerta[] = [];
  if (entrada.incidencias > INCIDENCIAS_LIMITE)
    alertas.push({ tono: "critico", texto: `Incidencias: ${entrada.incidencias} days this quarter (limit is ${INCIDENCIAS_LIMITE}).` });
  else if (entrada.incidencias === INCIDENCIAS_LIMITE)
    alertas.push({ tono: "aviso", texto: `Incidencias: ${entrada.incidencias} days — at the limit.` });
  if (entrada.qaBloqueado) alertas.push({ tono: "critico", texto: "QA Results are below the required minimum." });
  else if (entrada.qaAdvertencia) alertas.push({ tono: "aviso", texto: "QA Results are close to the required minimum." });
  if (!alertas.length) alertas.push({ tono: "ok", texto: "All clear — great shape." });
  return alertas;
}

/* ---------------- Incidencias (archivo RAW ONSITE / ONLINE) ---------------- */

export type OrigenIncidencia = "ONSITE" | "ONLINE";

/** Categorías que cuentan como incidencia. Configuración: editar aquí sin tocar el cálculo. */
export const CATEGORIAS_INCIDENCIA: Record<OrigenIncidencia, string[]> = {
  ONSITE: [
    "PERMISO PERSONAL AUTORIZADO",
    "INCAPACIDAD",
    "ENFERMA/O, ACCIDIENTADO/A, VA CAMINO AL HOSPITAL",
    "PROBLEMA O EMERGENCIA PERSONAL",
    "CLASE IMPARTIDA POR COORDINADOR ACADEMICO",
    "EMERGENCIA FAMILIAR DE PRIMER GRADO",
    "CITA MEDICA AUTORIZADA CON ANTICIPACIÓN",
    "FALLECIMIENTO DE FAMILIAR, PRIMER GRADO",
    "RENUNCIA INMEDIATA",
    "DESPIDO INMEDIATO",
  ],
  ONLINE: [
    "PERMISO PERSONAL AUTORIZADO",
    "INCAPACIDAD",
    "ENFERMA/O, ACCIDIENTADO/A, VA CAMINO AL HOSPITAL",
    "PROBLEMA O EMERGENCIA PERSONAL",
    "CLASE IMPARTIDA POR COORDINADOR ACADEMICO",
    "EMERGENCIA FAMILIAR DE PRIMER GRADO",
    "CITA MEDICA AUTORIZADA CON ANTICIPACIÓN",
    "RENUNCIA INMEDIATA",
    "DESPIDO INMEDIATO",
    "LLEGADA TARDE",
    "PROBLEMAS TECNICOS",
    "NO ELECTRICIDAD",
    "COMPUTER ISSUES",
    "NO INTERNET",
  ],
};

const normalizarCategoria = (t: unknown) =>
  String(t ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toUpperCase();

const CATEGORIAS_NORMALIZADAS: Record<OrigenIncidencia, Set<string>> = {
  ONSITE: new Set(CATEGORIAS_INCIDENCIA.ONSITE.map(normalizarCategoria)),
  ONLINE: new Set(CATEGORIAS_INCIDENCIA.ONLINE.map(normalizarCategoria)),
};

export function cuentaIncidencia(origen: OrigenIncidencia, categoria: unknown): boolean {
  const c = normalizarCategoria(categoria);
  return c !== "" && CATEGORIAS_NORMALIZADAS[origen].has(c);
}

/** El archivo usa el ID base ×10,000 para separar sucursales del mismo coach. */
export function idCoachBase(id: number): number {
  return id >= 10000 && id % 10000 === 0 ? id / 10000 : id;
}

/** Semana ISO (lunes a domingo) de una fecha aaaa-mm-dd, como "2026-W35". */
export function semanaIso(fecha: string): string {
  const [a, m, d] = fecha.slice(0, 10).split("-").map(Number);
  const t = new Date(Date.UTC(a!, m! - 1, d!));
  const dia = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - dia);
  const inicioAnio = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  const semana = Math.ceil(((t.getTime() - inicioAnio.getTime()) / 86400000 + 1) / 7);
  return `${t.getUTCFullYear()}-W${String(semana).padStart(2, "0")}`;
}

/** Días y semanas únicas de un conjunto de fechas. Sin fechas: null (NO DATA). */
export function resumenIncidencias(fechas: string[]) {
  if (!fechas.length) return { incidencias: 0, dias: null, semanas: null };
  const dias = new Set(fechas.map((f) => f.slice(0, 10)));
  return {
    incidencias: fechas.length,
    dias: dias.size,
    semanas: new Set([...dias].map(semanaIso)).size,
  };
}

/** Retention: <80% BAD, 80% a <90% GREAT, ≥90% SUPERSTAR. Recibe el porcentaje 0–100. */
export function categoriaRetencion(retencion: number | null): "BAD" | "GREAT" | "SUPERSTAR" | null {
  if (retencion === null || !Number.isFinite(retencion)) return null;
  if (retencion >= 90) return "SUPERSTAR";
  if (retencion >= 80) return "GREAT";
  return "BAD";
}

export interface MesRetencion {
  do_count: number | null;
  active_students: number | null;
  fc_do: number | null;
}

/**
 * Trimestre con la misma fórmula de COACH GRAL sobre la población combinada
 * (no promedia porcentajes): DO% = ΣDO / ΣActive, Retention = 1 − DO%,
 * CLV = REDONDEAR.MAS(1 / (ΣFC DO / ΣActive)). Meses sin datos no cuentan como cero.
 */
export function retencionTrimestre(meses: MesRetencion[]) {
  const con = meses.filter((m) => m.active_students !== null && m.do_count !== null);
  const activos = con.reduce((a, m) => a + (m.active_students ?? 0), 0);
  if (!con.length || activos <= 0) return { retencion: null, doPct: null, clv: null, categoria: null };
  const dos = con.reduce((a, m) => a + (m.do_count ?? 0), 0);
  const fc = con.reduce((a, m) => a + (m.fc_do ?? m.do_count ?? 0), 0);
  const doPct = (dos * 100) / activos;
  const retencion = 100 - doPct;
  const fcPct = fc / activos;
  return {
    retencion,
    doPct,
    clv: fcPct > 0 ? Math.ceil(1 / fcPct - 1e-9) : null,
    categoria: categoriaRetencion(retencion),
  };
}

/** Hires: solo esta categoría de tenure cuenta como 2M+. */
export const CATEGORIA_HIRES_2M = "2 MESES O MÁS";
export const esHire2m = (categoria: string | null | undefined) =>
  String(categoria ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toUpperCase() === "2 MESES O MAS";

export interface FilaHire {
  tipo: "hire" | "meta";
  period_month: string;
  student_id: number | null;
  es_2m: boolean;
  meta: number | null;
}

export interface ResultadoHires {
  hires: number;
  meta: number | null;
  hires2m: number;
  cr: number | null;
  cr2m: number | null;
}

const pctDe = (n: number, meta: number | null) => (meta && meta > 0 ? (n / meta) * 100 : null);

/**
 * Hires de un conjunto de filas (un mes o un trimestre): estudiantes únicos,
 * 2M+ únicos y meta sumada. Sin filas devuelve null (No data, no cero).
 */
export function resumenHires(filas: FilaHire[]): ResultadoHires | null {
  if (!filas.length) return null;
  const todos = new Set<number>();
  const dos = new Set<number>();
  let meta: number | null = null;
  for (const f of filas) {
    if (f.tipo === "meta") {
      if (f.meta !== null && Number.isFinite(f.meta)) meta = (meta ?? 0) + f.meta;
    } else if (f.student_id !== null) {
      todos.add(f.student_id);
      if (f.es_2m) dos.add(f.student_id);
    }
  }
  return { hires: todos.size, meta, hires2m: dos.size, cr: pctDe(todos.size, meta), cr2m: pctDe(dos.size, meta) };
}

/** Semáforo de CR % 2M+: <15 rojo, 15–<30 amarillo, ≥30 verde. */
export function estadoCr2m(cr2m: number | null): "rojo" | "amarillo" | "verde" | null {
  if (cr2m === null || !Number.isFinite(cr2m)) return null;
  if (cr2m >= 30) return "verde";
  if (cr2m >= 15) return "amarillo";
  return "rojo";
}

/** Lateness: cada fila de incidencias con categoría LLEGADA TARDE es un evento (varias el mismo día cuentan aparte). */
export function esLlegadaTarde(categoria: unknown): boolean {
  return normalizarCategoria(categoria) === "LLEGADA TARDE";
}

export function contarLlegadasTarde(filas: { fecha: string; otros_motivos: string | null }[], desde: string, hasta: string): number {
  return filas.filter((f) => f.fecha >= desde && f.fecha < hasta && esLlegadaTarde(f.otros_motivos)).length;
}

/** Comentarios CSAT (vista desplegada): Coach Score <= 8 es detractor, >= 9 positivo. */
export type GrupoComentario = "detractor" | "positivo";
export function grupoComentarioCsat(score: number | null | undefined): GrupoComentario | null {
  if (score === null || score === undefined || !Number.isFinite(score)) return null;
  return score <= 8 ? "detractor" : "positivo";
}

/** Tono visual del badge: 1–6 rojo, 7–8 ámbar (siguen siendo detractores), 9–10 verde. */
export function tonoNotaCsat(score: number | null | undefined): "rojo" | "ambar" | "verde" | null {
  const g = grupoComentarioCsat(score);
  if (!g) return null;
  if (g === "positivo") return "verde";
  return (score as number) <= 6 ? "rojo" : "ambar";
}

/** Orden: nota ascendente; con la misma nota, el más reciente primero; sin nota al final. */
export function ordenarComentariosCsat<T extends { coach_score: number | null; period_month: string; id: number | string }>(filas: T[]): T[] {
  return [...filas].sort((a, b) => {
    const sa = a.coach_score ?? Infinity;
    const sb = b.coach_score ?? Infinity;
    if (sa !== sb) return sa - sb;
    if (a.period_month !== b.period_month) return a.period_month < b.period_month ? 1 : -1;
    return String(a.id).localeCompare(String(b.id), undefined, { numeric: true });
  });
}

/** Tendencia QA: nota actual menos la evaluación anterior del coach por fecha de monitoreo (desempate por id). */
export function tendenciasQa<T extends { id: number | string; fecha_monitoreo: string; nota_final: number | null }>(filas: T[]) {
  const orden = [...filas].sort((a, b) =>
    a.fecha_monitoreo !== b.fecha_monitoreo ? (a.fecha_monitoreo < b.fecha_monitoreo ? -1 : 1) : String(a.id).localeCompare(String(b.id), undefined, { numeric: true }));
  let previa: number | null = null;
  return orden.map((f) => {
    const nota = typeof f.nota_final === "number" && Number.isFinite(f.nota_final) ? f.nota_final : null;
    const tendencia = nota !== null && previa !== null ? Math.round((nota - previa) * 100) / 100 : null;
    if (nota !== null) previa = nota;
    return { ...f, tendencia };
  });
}

/** Niveles de COACH X NIVEL en orden académico: [etiqueta, columna DO, columna activos]. */
export const NIVELES_RETENCION: [string, string, string][] = [
  ["B0", "b0", "a b0"], ["B1", "b1", "a b1"], ["B2", "b2", "a b2"], ["B3", "b3", "a b3"], ["B4", "b4", "a b4"],
  ["B4 Review", "b4 r", "a b4r"], ["INT", "int", "a int"], ["ADV", "adv", "a adv"], ["Master", "master", "a master"],
];
export type NivelRetencion = { nivel: string; do: number; activos: number };

/**
 * Retention por nivel = 1 − ΣDO / ΣActivos (misma relación que COACH X NIVEL). Combina todos los meses
 * recibidos (Q Total no promedia porcentajes) y omite niveles sin activos.
 */
export function retencionPorNivel(meses: (NivelRetencion[] | null | undefined)[]) {
  const suma = new Map<string, { do: number; activos: number }>();
  for (const lista of meses) for (const n of lista ?? []) {
    const s = suma.get(n.nivel) ?? { do: 0, activos: 0 };
    s.do += Number(n.do) || 0;
    s.activos += Number(n.activos) || 0;
    suma.set(n.nivel, s);
  }
  return NIVELES_RETENCION.flatMap(([nivel]) => {
    const s = suma.get(nivel);
    if (!s || s.activos <= 0) return [];
    return [{ nivel, retencion: Math.max(0, (1 - s.do / s.activos) * 100) }];
  });
}
