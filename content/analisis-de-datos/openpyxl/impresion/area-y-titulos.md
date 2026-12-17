---
titulo: Área y títulos repetidos
orden: 30
busqueda:
  - print_area
  - print_title_rows
  - print_title_cols
plantilla: curso
---

## Explicación

print_area limita la impresión; print_title_rows y print_title_cols repiten encabezados.

## Ejemplo [1] · Repetir cabeceras en páginas

```python probar
ws.print_area = 'A1:G6'
ws.print_title_rows = '1:1'
ws.print_title_cols = 'A:A'
print(ws.print_title_rows,ws.print_title_cols)
```

### Resultado

$1:$1 $A:$A; encabezados repetidos en impresión.

## Para recordar

Los títulos repetidos no duplican celdas.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.
