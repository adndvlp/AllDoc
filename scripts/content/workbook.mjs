// Un libro registrado guarda sus fórmulas como texto. Las maquetas y las tablas muestran el resultado, como hace la
// aplicación, y conservan la fórmula aparte para la barra de fórmulas. Solo se calculan productos de dos celdas de la
// misma hoja, que es lo único que usan los libros del temario: cualquier otra fórmula se rechaza.
const product = /^=([A-Z])([1-9]\d*)\*([A-Z])([1-9]\d*)$/;

/** Hojas de un libro registrado con sus valores calculados y, si las tiene, sus fórmulas por celda. */
export function workbook(text) {
  return JSON.parse(text).map(sheet => {
    const formulas = {};
    const rows = sheet.rows.map((row, i) => row.map((cell, j) => {
      if (!String(cell).startsWith('=')) return cell;
      const ref = String.fromCharCode(65 + j) + (i + 1);
      const match = product.exec(cell);
      const [left, right] = match ? [[match[1], match[2]], [match[3], match[4]]].map(([column, row]) => {
        const value = sheet.rows[row - 1]?.[column.charCodeAt(0) - 65];
        return value === undefined || value === '' ? NaN : Number(value);
      }) : [NaN, NaN];
      if (!Number.isFinite(left * right)) throw Error(`No se puede calcular la fórmula ${cell} de ${sheet.name}!${ref}.`);
      formulas[ref] = cell;
      return String(left * right);
    }));
    return Object.keys(formulas).length ? {...sheet, rows, formulas} : sheet;
  });
}
