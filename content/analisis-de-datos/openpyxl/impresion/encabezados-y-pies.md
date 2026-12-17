---
titulo: Encabezados y pies
orden: 50
busqueda:
  - oddHeader
  - oddFooter
  - número de página
plantilla: curso
---

## Explicación

oddHeader y oddFooter permiten añadir textos y códigos de página en páginas impares o todas si no hay diseño diferente.

## Ejemplo [1] · Añadir título y numeración de páginas

```python probar
ws.oddHeader.center.text = 'Reporte de ventas'
ws.oddFooter.right.text = 'Pagina &P de &N'
print(ws.oddHeader.center.text)
```

### Resultado

Reporte de ventas; numeración al imprimir.

## Para recordar

&P es página actual y &N total de páginas.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.
