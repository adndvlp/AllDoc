// Como en Excel: los números y las fechas van a la derecha de la celda; el texto, a la izquierda; TRUE, FALSE y los errores, en el centro.
const numero = /^[-+(]?\s?[$€£¥]?\s?-?\d[\d.,]*(?:E[+-]?\d+)?\s?(?:%|[$€£¥])?\)?$/i;
const fecha = /^(?:\d{1,4}([/-])\d{1,2}\1\d{1,4})?(?:(?:^|\s)\d{1,2}:\d{2}(?::\d{2})?(?:\s?[ap]\.?\s?m\.?)?)?$/i;
const centro = /^(?:TRUE|FALSE|VERDADERO|FALSO|#(?:N\/A|[A-ZÁÉÍÓÚÑ¡¿/0-9_]+[!?]))$/;

/** Una cifra con ceros delante, como 00123, solo se ve así cuando la celda la guarda como texto. */
export function alineacion(value: string, comoTexto = false): 'texto' | 'centro' | undefined {
  if (!value) return undefined;
  if (comoTexto || /^0\d+$/.test(value)) return 'texto';
  if (centro.test(value)) return 'centro';
  return numero.test(value) || fecha.test(value) ? undefined : 'texto';
}
