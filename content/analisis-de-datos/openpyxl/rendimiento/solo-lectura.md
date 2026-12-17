---
titulo: read_only=True
orden: 20
busqueda:
  - read_only
  - iteración incremental
plantilla: curso
---

## Explicación

Carga las filas de manera diferida con ReadOnlyWorksheet.

## Ejemplo [1] · Sumar unidades en lectura optimizada

```python probar
libro = load_workbook('ventas_base.xlsx',read_only=True)
try:
    hoja = libro['Ventas']
    print(sum(r[3] for r in hoja.iter_rows(min_row=2,values_only=True)))
finally:
    libro.close()
```

### Resultado

13 unidades.

## Para recordar

No permite editar y requiere close() explícito; iter_cols no está disponible.
