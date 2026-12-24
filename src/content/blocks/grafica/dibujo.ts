// Geometría de los gráficos SVG. No depende de React: la usan la vista para dibujar y la validación para rechazar rótulos que no caben.

/** Una serie es una lista de números con un nombre: un color y una forma en todo el gráfico. */
export type Serie = {nombre: string; valores: (number | null)[]};
export type Paso = {nombre: string; valor: number; total: boolean};
type Comun = {
  titulo: string; descripcion: string;
  /** Títulos de los ejes, si la ficha los escribe. */
  ejes: {horizontal?: string; vertical?: string; secundario?: string};
  /** Primer valor del eje de los números. Sin él, el eje empieza en cero. */
  minimo?: number;
  etiquetas: string[]; partes: string[]; botones: string[];
};
export type Grafico = Comun & (
  | {tipo: 'columnas'; categorias: string[]; series: Serie[]; horizontal: boolean; porcentaje: boolean}
  | {tipo: 'lineas'; categorias: string[]; series: Serie[]; porcentaje: boolean}
  | {tipo: 'dispersion'; puntos: [number, number][]; tendencia: boolean}
  | {tipo: 'circular' | 'anillo'; categorias: string[]; series: Serie[]}
  | {tipo: 'combinado'; categorias: string[]; series: Serie[]; secundario: boolean; porcentaje: boolean}
  | {tipo: 'histograma'; categorias: string[]; series: Serie[]}
  | {tipo: 'pareto'; categorias: string[]; series: Serie[]}
  | {tipo: 'caja'; categorias: string[]; cajas: Caja[]}
  | {tipo: 'cascada'; pasos: Paso[]}
);
/** Resumen de una lista: los cuartiles dejan fuera la mediana al contar, como hace Excel si no se cambia. */
export type Caja = {q1: number; mediana: number; q3: number; media: number; bigotes: [number, number]; atipicos: number[]};

export type Marca =
  | {k: 'barra'; x: number; y: number; w: number; h: number; serie: number}
  | {k: 'trazo'; d: string; estilo: 'rejilla' | 'eje' | 'conector' | 'linea' | 'tendencia' | 'sector' | 'caja'; serie?: number}
  | {k: 'punto'; x: number; y: number; forma: Forma; serie: number}
  | {k: 'texto'; x: number; y: number; texto: string; ancla: 'start' | 'middle' | 'end'; rol: 'eje' | 'dato' | 'dentro'; giro?: boolean}
  | {k: 'numero'; x: number; y: number; n: number};
export type Forma = 'circulo' | 'cuadrado' | 'rombo' | 'aspa';
export type Leyenda = {serie: number; nombre: string; forma: 'color' | Forma};
export type Lienzo = {ancho: number; alto: number; marcas: Marca[]; leyenda: Leyenda[]};

export const ANCHO = 320;
const LINEA = 14;
const formas: Forma[] = ['circulo', 'cuadrado', 'rombo'];

/** Nombre de cada parte numerable, en español y en inglés, tal como aparece en Excel y en sus hojas de ayuda. */
export const partes: Readonly<Record<string, readonly [string, string]>> = {
  titulo: ['Título del gráfico', 'Chart Title'],
  'eje-vertical': ['Eje vertical', 'Vertical Axis'],
  'eje-horizontal': ['Eje horizontal', 'Horizontal Axis'],
  'eje-secundario': ['Eje secundario', 'Secondary Axis'],
  serie: ['Serie de datos', 'Data Series'],
  etiqueta: ['Etiqueta de datos', 'Data Label'],
  cuadricula: ['Líneas de cuadrícula', 'Gridlines'],
  leyenda: ['Leyenda', 'Legend'],
  'bigote-superior': ['Bigote de arriba', 'Whisker'],
  caja: ['Caja', 'Box'],
  mediana: ['Mediana', 'Median'],
  media: ['Marcador de media', 'Mean Marker'],
  'bigote-inferior': ['Bigote de abajo', 'Whisker'],
  atipico: ['Valor atípico', 'Outlier'],
};

/** Ancho aproximado de un texto de 12 px con las letras del sitio, un poco por encima del real. */
export function medir(text: string) {
  let width = 0;
  for (const ch of text) width += /[0-9]/.test(ch) ? 7 : /[iljtfr.,:;'|()[\] ]/.test(ch) ? 4.2 : /[mwMW%]/.test(ch) ? 10.8 : /[A-ZÁÉÍÓÚÑ]/.test(ch) ? 8.6 : 6.9;
  return width;
}

/** Reparte un rótulo en una o dos líneas. Falla si alguna no cabe: el autor debe acortarlo. */
export function partir(text: string, width: number): string[] {
  if (medir(text) <= width) return [text];
  const words = text.split(' ');
  for (let cut = words.length - 1; cut > 0; cut--) {
    const lines = [words.slice(0, cut).join(' '), words.slice(cut).join(' ')];
    if (lines.every(line => medir(line) <= width)) return lines;
  }
  throw Error(`El rótulo «${text}» no cabe en el gráfico. Acórtalo o usa menos categorías.`);
}

export const numero = (value: number) => String(Number(value.toFixed(10)));
export const porciento = (value: number) => Math.round(value * 100) + '%';
const redondo = (value: number) => Math.round(value * 100) / 100;

/** Valores del eje: de cero, o del mínimo pedido, hasta pasar el mayor, con pasos de 1, 2 o 5 por una potencia de diez. */
export function escala(values: readonly number[], minimo?: number): number[] {
  const top = Math.max(...values, 0), bottom = Math.min(...values, 0);
  const low = minimo ?? bottom, span = (top - low || 1) * 1.05;
  const power = 10 ** Math.floor(Math.log10(span / 8));
  const step = [1, 2, 5, 10].map(n => n * power).find(n => span / n <= 8)!;
  const first = minimo ?? Math.floor(bottom / step) * step;
  const ticks = [first];
  while (ticks.at(-1)! < low + span - step * 1e-9 && ticks.length < 12) ticks.push(Number((ticks.at(-1)! + step).toFixed(10)));
  return ticks;
}

/** Límites de los intervalos de un histograma: el primero empieza en el menor valor e incluye sus dos extremos. */
export function intervalos(datos: readonly number[], ancho: number) {
  const low = Math.min(...datos), high = Math.max(...datos);
  const count = Math.max(1, Math.ceil((high - low) / ancho - 1e-9));
  return Array.from({length: count}, (_, i) => {
    const from = Number((low + i * ancho).toFixed(10)), to = Number((low + (i + 1) * ancho).toFixed(10));
    return {rotulo: `${i ? '(' : '['}${numero(from)}, ${numero(to)}]`, cuenta: datos.filter(n => (i ? n > from : n >= from) && n <= to).length};
  });
}

export function resumir(datos: readonly number[]): Caja {
  const sorted = [...datos].sort((a, b) => a - b), size = sorted.length;
  const at = (share: number) => {
    const place = share * (size + 1), base = Math.floor(place);
    return sorted[base - 1] + (place - base) * ((sorted[base] ?? sorted[base - 1]) - sorted[base - 1]);
  };
  const [q1, mediana, q3] = [at(.25), at(.5), at(.75)];
  const reach = 1.5 * (q3 - q1), near = sorted.filter(n => n >= q1 - reach && n <= q3 + reach);
  return {q1, mediana, q3, media: datos.reduce((sum, n) => sum + n, 0) / size,
    bigotes: [near[0], near.at(-1)!], atipicos: sorted.filter(n => !near.includes(n))};
}

/** Recta que pasa lo más cerca posible de todos los puntos. */
export function recta(puntos: readonly (readonly [number, number])[]) {
  const n = puntos.length, mx = puntos.reduce((s, p) => s + p[0], 0) / n, my = puntos.reduce((s, p) => s + p[1], 0) / n;
  const pendiente = puntos.reduce((s, [x, y]) => s + (x - mx) * (y - my), 0) / puntos.reduce((s, [x]) => s + (x - mx) ** 2, 0);
  return {pendiente, corte: my - pendiente * mx};
}

type Marco = {x0: number; x1: number; y0: number; y1: number; alto: number};

/** Dibuja un gráfico ya validado. */
export function dibujar(g: Grafico): Lienzo {
  const marcas: Marca[] = [];
  const badge = (part: string, x: number, y: number) => {
    const n = g.partes.indexOf(part) + 1;
    if (n) marcas.push({k: 'numero', x: redondo(x), y: redondo(y), n});
  };
  const text = (x: number, y: number, texto: string, ancla: 'start' | 'middle' | 'end', rol: 'eje' | 'dato' | 'dentro' = 'eje') =>
    marcas.push({k: 'texto', x: redondo(x), y: redondo(y), texto, ancla, rol});
  const line = (d: string, estilo: 'rejilla' | 'eje' | 'conector' | 'tendencia' | 'caja') => marcas.push({k: 'trazo', d, estilo});
  const leyenda = (names: readonly string[], shapes?: readonly ('color' | Forma)[]) =>
    names.map((nombre, serie): Leyenda => ({serie, nombre, forma: shapes?.[serie] ?? 'color'}));

  if (g.tipo === 'circular' || g.tipo === 'anillo') return sectores(g, marcas);

  // Los números del eje vertical, o las categorías en las barras horizontales, deciden el margen izquierdo.
  const tumbado = g.tipo === 'columnas' && g.horizontal;
  const percentage = 'porcentaje' in g && g.porcentaje;
  const values = g.tipo === 'dispersion' ? g.puntos.map(point => point[1]) : g.tipo === 'caja' ? g.cajas.flatMap(box => [...box.bigotes, ...box.atipicos, box.q1, box.q3])
    : g.tipo === 'cascada' ? cascada(g.pasos).flatMap(step => [step.desde, step.hasta])
    : (g.tipo === 'combinado' && g.secundario || g.tipo === 'pareto' ? g.series.slice(0, 1) : g.series).flatMap(serie => serie.valores.filter(n => n !== null));
  const ticks = escala(values, g.minimo);
  const shown = (value: number) => percentage && g.tipo !== 'combinado' ? porciento(value) : numero(value);
  const second = g.tipo === 'combinado' && g.secundario ? escala(g.series[1].valores.filter(n => n !== null)) : g.tipo === 'pareto' ? [0, .2, .4, .6, .8, 1] : null;
  const secondText = (value: number) => g.tipo === 'pareto' || percentage ? porciento(value) : numero(value);
  const names = g.tipo === 'cascada' ? g.pasos.map(step => step.nombre) : g.tipo === 'dispersion' ? [] : g.categorias;

  const numbered = g.partes.length > 0;
  const side = tumbado ? Math.min(118, Math.max(...names.map(medir))) : Math.max(...ticks.map(value => medir(shown(value))));
  const x0 = Math.ceil(side + 8 + (g.ejes.vertical ? 18 : 0));
  const x1 = ANCHO - Math.ceil(second ? Math.max(...second.map(value => medir(secondText(value)))) + 8 + (g.ejes.secundario ? 18 : 0) : numbered ? 24 : 12);
  const size = tumbado ? Math.max(120, names.length * 40) : 180;
  const y0 = numbered || g.etiquetas.length ? 24 : 10, y1 = y0 + size;
  const band = tumbado ? size / names.length : (x1 - x0) / Math.max(1, names.length);
  const wrapped = tumbado ? names.map(name => partir(name, 118)) : names.map(name => partir(name, band - 4));
  const below = tumbado || g.tipo === 'dispersion' ? 1 : Math.max(1, ...wrapped.map(lines => lines.length));
  const marco: Marco = {x0, x1, y0, y1, alto: Math.ceil(y1 + 8 + below * LINEA + (g.ejes.horizontal ? 18 : 0))};

  const at = (value: number, scale = ticks) => tumbado
    ? x0 + (value - scale[0]) / (scale.at(-1)! - scale[0]) * (x1 - x0) : y1 - (value - scale[0]) / (scale.at(-1)! - scale[0]) * (y1 - y0);
  const middle = (i: number) => tumbado ? y1 - (i + .5) * band : x0 + (i + .5) * band;

  // Cuadrícula, ejes y sus rótulos.
  for (const value of ticks) {
    const p = redondo(at(value));
    if (tumbado) {
      line(`M${p} ${y0}V${y1}`, value === ticks[0] ? 'eje' : 'rejilla');
      text(p, y1 + 16, shown(value), 'middle');
    } else {
      line(`M${x0} ${p}H${x1}`, value === ticks[0] ? 'eje' : 'rejilla');
      text(x0 - 6, p + 4, shown(value), 'end');
    }
  }
  if (tumbado) wrapped.forEach((lines, i) => lines.forEach((part, j) => text(x0 - 6, middle(i) + 4 + (j - (lines.length - 1) / 2) * LINEA, part, 'end')));
  else wrapped.forEach((lines, i) => lines.forEach((part, j) => text(middle(i), y1 + 16 + j * LINEA, part, 'middle')));
  if (second) for (const value of second) text(x1 + 6, at(value, second) + 4, secondText(value), 'start');
  if (g.ejes.horizontal) text((x0 + x1) / 2, marco.alto - 5, g.ejes.horizontal, 'middle');
  const upright = (x: number, texto: string) => marcas.push({k: 'texto', x, y: redondo((y0 + y1) / 2), texto, ancla: 'middle', rol: 'eje', giro: true});
  if (g.ejes.vertical) upright(11, g.ejes.vertical);
  if (g.ejes.secundario) upright(ANCHO - 5, g.ejes.secundario);
  badge('eje-vertical', tumbado ? x0 - 14 : x0 - 14, y0 - 14);
  badge('eje-secundario', x1 + 14, y0 - 14);
  badge('eje-horizontal', x1 + 12, y1 + 12);
  badge('cuadricula', x1 + 12, tumbado ? y0 : at(ticks[Math.floor(ticks.length / 2)]));

  const drawLine = (serie: number, valores: readonly (number | null)[], scale: number[], mark: boolean) => {
    let d = '', open = false;
    valores.forEach((value, i) => {
      if (value === null) { open = false; return; }
      d += `${open ? 'L' : 'M'}${redondo(middle(i))} ${redondo(at(value, scale))}`;
      open = true;
    });
    marcas.push({k: 'trazo', d, estilo: 'linea', serie});
    if (mark) valores.forEach((value, i) => value !== null && marcas.push({k: 'punto', x: redondo(middle(i)), y: redondo(at(value, scale)), forma: formas[serie], serie}));
  };
  const bars = (columns: Serie[], gap: number, limit = 44) => {
    const wide = Math.min(limit, (band * (1 - gap) - 2 * (columns.length - 1)) / columns.length);
    columns.forEach((serie, s) => serie.valores.forEach((value, i) => {
      if (value === null) return;
      // En las barras horizontales la primera serie queda abajo, como las categorías.
      const order = tumbado ? columns.length - 1 - s : s;
      const start = middle(i) - (columns.length * wide + 2 * (columns.length - 1)) / 2 + order * (wide + 2);
      const zero = at(Math.max(ticks[0], 0)), end = at(Math.max(ticks[0], value));
      const [from, to] = [Math.min(zero, end), Math.max(zero, end)];
      marcas.push(tumbado ? {k: 'barra', x: redondo(from), y: redondo(start), w: redondo(to - from), h: redondo(wide), serie: s}
        : {k: 'barra', x: redondo(start), y: redondo(from), w: redondo(wide), h: redondo(to - from), serie: s});
      const label = shown(value);
      if (g.etiquetas.length) {
        if (tumbado) text(to + 5, start + wide / 2 + 4, label, 'start', 'dato');
        else {
          if (columns.length > 1 && medir(label) > wide + 6) throw Error(`La etiqueta «${label}» no cabe sobre su columna. Quita etiquetas o usa menos categorías.`);
          text(start + wide / 2, from - 5, label, 'middle', 'dato');
        }
      }
      if (!s && !i) {
        badge('serie', start + wide / 2, tumbado ? start + wide / 2 : (from + to) / 2);
        badge('etiqueta', start + wide / 2 + medir(label) / 2 + 12, from - 9);
      }
    }));
  };

  switch (g.tipo) {
    case 'columnas':
      bars(g.series, .4);
      return {ancho: ANCHO, alto: marco.alto, marcas, leyenda: g.series.length > 1 ? leyenda(g.series.map(serie => serie.nombre)) : []};
    case 'lineas': {
      g.series.forEach((serie, i) => drawLine(i, serie.valores, ticks, true));
      if (g.etiquetas.length) g.categorias.forEach((_, i) => {
        // Con dos líneas, la etiqueta del valor mayor va encima de su punto y la del menor, debajo.
        const here = g.series.flatMap(serie => serie.valores[i] ?? []).sort((a, b) => b - a);
        here.forEach((value, j) => text(middle(i), at(value) + (j ? 18 : -9), shown(value), 'middle', 'dato'));
      });
      return {ancho: ANCHO, alto: marco.alto, marcas, leyenda: g.series.length > 1 ? leyenda(g.series.map(serie => serie.nombre), formas) : []};
    }
    case 'combinado':
      bars(g.series.slice(0, 1), .5);
      drawLine(1, g.series[1].valores, second ?? ticks, true);
      return {ancho: ANCHO, alto: marco.alto, marcas, leyenda: leyenda(g.series.map(serie => serie.nombre), ['color', 'cuadrado'])};
    case 'histograma':
      bars(g.series, 2 / band, band);
      return {ancho: ANCHO, alto: marco.alto, marcas, leyenda: []};
    case 'pareto':
      bars(g.series.slice(0, 1), .12, band);
      drawLine(1, g.series[1].valores, second!, true);
      return {ancho: ANCHO, alto: marco.alto, marcas, leyenda: leyenda(g.series.map(serie => serie.nombre), ['color', 'cuadrado'])};
    case 'cascada': {
      const steps = cascada(g.pasos), wide = Math.min(48, band * .66);
      steps.forEach((step, i) => {
        const [from, to] = [at(Math.max(step.desde, step.hasta)), at(Math.min(step.desde, step.hasta))];
        marcas.push({k: 'barra', x: redondo(middle(i) - wide / 2), y: redondo(from), w: redondo(wide), h: redondo(to - from), serie: step.serie});
        if (steps[i + 1]) line(`M${redondo(middle(i) + wide / 2)} ${redondo(at(step.hasta))}H${redondo(middle(i + 1) - wide / 2)}`, 'conector');
        if (g.etiquetas.length) text(middle(i), from - 5, numero(g.pasos[i].valor), 'middle', 'dato');
      });
      return {ancho: ANCHO, alto: marco.alto, marcas, leyenda: leyenda(['Aumento', 'Disminución', 'Total'])};
    }
    case 'caja': {
      const wide = Math.min(56, band * .4);
      g.cajas.forEach((box, i) => {
        const center = middle(i), [left, right] = [center - wide / 2, center + wide / 2], p = (value: number) => redondo(at(value));
        for (const [end, edge] of [[box.bigotes[1], box.q3], [box.bigotes[0], box.q1]]) {
          if (end !== edge) line(`M${redondo(center)} ${p(edge)}V${p(end)}M${redondo(center - wide / 4)} ${p(end)}h${redondo(wide / 2)}`, 'caja');
        }
        marcas.push({k: 'barra', x: redondo(left), y: p(box.q3), w: redondo(wide), h: redondo(at(box.q1) - at(box.q3)), serie: 0});
        line(`M${redondo(left)} ${p(box.mediana)}H${redondo(right)}`, 'caja');
        marcas.push({k: 'punto', x: redondo(center), y: p(box.media), forma: 'aspa', serie: 0});
        for (const value of box.atipicos) marcas.push({k: 'punto', x: redondo(center), y: p(value), forma: 'circulo', serie: 0});
        if (i) return;
        const at1 = right + 16;
        badge('bigote-superior', at1, p(box.bigotes[1]));
        badge('caja', left - 16, (p(box.q1) + p(box.q3)) / 2);
        badge('mediana', at1, p(box.mediana));
        badge('media', at1, p(box.media));
        badge('bigote-inferior', at1, p(box.bigotes[0]));
        if (box.atipicos.length) badge('atipico', at1, p(box.atipicos.at(-1)!));
      });
      return {ancho: ANCHO, alto: marco.alto, marcas, leyenda: []};
    }
    case 'dispersion': {
      const xs = g.puntos.map(point => point[0]), scale = escala(xs);
      const across = (value: number) => redondo(x0 + (value - scale[0]) / (scale.at(-1)! - scale[0]) * (x1 - x0));
      for (const value of scale) {
        if (value !== scale[0]) line(`M${across(value)} ${y0}V${y1}`, 'rejilla');
        text(across(value), y1 + 16, numero(value), 'middle');
      }
      line(`M${x0} ${y0}V${y1}`, 'eje');
      if (g.tendencia) {
        const {pendiente, corte} = recta(g.puntos), [from, to] = [Math.min(...xs), Math.max(...xs)];
        line(`M${across(from)} ${redondo(at(corte + pendiente * from))}L${across(to)} ${redondo(at(corte + pendiente * to))}`, 'tendencia');
      }
      for (const [x, y] of g.puntos) marcas.push({k: 'punto', x: across(x), y: redondo(at(y)), forma: 'circulo', serie: 0});
      return {ancho: ANCHO, alto: marco.alto, marcas, leyenda: []};
    }
  }
}

/** Cada paso de una cascada empieza donde acabó el anterior. Un total empieza en cero y vale lo que dice. */
export function cascada(pasos: readonly Paso[]) {
  let level = 0;
  return pasos.map(({valor, total}) => {
    const desde = total ? 0 : level;
    level = total ? valor : level + valor;
    return {desde, hasta: level, serie: total ? 2 : valor < 0 ? 1 : 0};
  });
}

function sectores(g: Extract<Grafico, {tipo: 'circular' | 'anillo'}>, marcas: Marca[]): Lienzo {
  const amounts = g.series[0].valores.map(value => value ?? 0), total = amounts.reduce((sum, n) => sum + n, 0);
  const outside = g.etiquetas.includes('nombre');
  const radius = 72, inner = g.tipo === 'anillo' ? 40 : 0, cx = ANCHO / 2, cy = radius + (outside ? 26 : 8);
  const point = (turn: number, r: number) => [redondo(cx + r * Math.sin(turn * 2 * Math.PI)), redondo(cy - r * Math.cos(turn * 2 * Math.PI))] as const;
  const texts: {y: number; right: boolean}[] = [];
  let from = 0;
  amounts.forEach((value, i) => {
    const share = value / total, to = from + share, half = from + share / 2, large = share > .5 ? 1 : 0;
    const [a, b] = [point(from, radius), point(to, radius)], [c, d] = [point(to, inner), point(from, inner)];
    marcas.push({k: 'trazo', estilo: 'sector', serie: i, d: share === 1
      ? `M${cx} ${cy - radius}A${radius} ${radius} 0 1 1 ${cx - .01} ${cy - radius}Z` + (inner ? `M${cx} ${cy - inner}A${inner} ${inner} 0 1 0 ${cx - .01} ${cy - inner}Z` : '')
      : `M${a[0]} ${a[1]}A${radius} ${radius} 0 ${large} 1 ${b[0]} ${b[1]}` + (inner ? `L${c[0]} ${c[1]}A${inner} ${inner} 0 ${large} 0 ${d[0]} ${d[1]}Z` : `L${cx} ${cy}Z`)});
    const lines = [...(outside ? [g.categorias[i]] : []),
      [...(g.etiquetas.includes('valor') ? [numero(value)] : []), ...(g.etiquetas.includes('porcentaje') ? [porciento(share)] : [])].join('; ')].filter(Boolean);
    if (lines.length) {
      const [x, y] = point(half, outside ? radius + 10 : inner ? (radius + inner) / 2 : radius * .62), right = x >= cx;
      if (outside) {
        const width = right ? ANCHO - x : x;
        for (const part of lines) if (medir(part) > width) throw Error(`El rótulo «${part}» no cabe junto a su sector. Acórtalo.`);
        if (texts.some(other => other.right === right && Math.abs(other.y - y) < lines.length * LINEA)) {
          throw Error('Los rótulos de dos sectores vecinos se pisan. Junta los más pequeños o quita nombre de etiquetas.');
        }
        texts.push({y, right});
      } else if (share * 2 * Math.PI * radius * .62 < Math.max(...lines.map(medir))) {
        throw Error(`El rótulo «${lines[0]}» no cabe dentro de su sector. Escribe nombre en etiquetas para ponerlo fuera.`);
      }
      lines.forEach((part, j) => marcas.push({k: 'texto', x, y: redondo(y + 4 + (j - (lines.length - 1) / 2) * LINEA), texto: part,
        ancla: outside ? right ? 'start' : 'end' : 'middle', rol: outside ? 'dato' : 'dentro'}));
    }
    from = to;
  });
  return {ancho: ANCHO, alto: cy + radius + (outside ? 26 : 8), marcas,
    leyenda: outside ? [] : g.categorias.map((nombre, serie) => ({serie, nombre, forma: 'color'}))};
}
