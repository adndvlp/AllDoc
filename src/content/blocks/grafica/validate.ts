type BarChart = {titulo:string; tipo:'barras'; valores:[string,number][]};

export function validate(raw: BarChart) {
  if (raw.tipo !== 'barras' || typeof raw.titulo !== 'string' || !raw.titulo.trim()
      || !Array.isArray(raw.valores) || !raw.valores.length || Object.keys(raw).length !== 3) {
    throw Error('Indica tipo: barras, un título y una lista de valores.');
  }
  const labels = new Set<string>();
  let max = 0;
  for (const row of raw.valores) {
    if (!Array.isArray(row) || row.length !== 2 || typeof row[0] !== 'string' ||
      !row[0].trim() || labels.has(row[0].trim()) || !Number.isFinite(row[1]) || row[1] < 0) {
      throw Error('Usa pares de etiqueta única e importe numérico igual o mayor que cero.');
    }
    labels.add(row[0].trim());
    max = Math.max(max,row[1]);
  }
  return {title:raw.titulo, bars:raw.valores.map(([label,value]) => ({label,value,percent:max ? value/max*100 : 0}))};
}

// Cuenta como apoyo visual en la auditoría (specs/contenido/07-didactica.md §6).
export const visual = true;
