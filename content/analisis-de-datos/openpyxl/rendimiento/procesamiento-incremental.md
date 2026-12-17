---
titulo: Procesamiento incremental
orden: 60
busqueda:
  - streaming
  - generador
  - memoria
plantilla: curso
---

## Explicación

Consume las filas una por una en vez de convertirlas todas en una lista.

## Ejemplo [1] · Acumular ventas sin materializar filas

```python probar
libro = load_workbook('ventas_base.xlsx',read_only=True)
try:
    total = 0
    for r in libro['Ventas'].iter_rows(min_row=2,values_only=True):
        if r[6]=='Completado':
            total += r[3]*r[4]
    print(total)
finally:
    libro.close()
```

### Resultado

1850\.

## Para recordar

list() materializa datos; un acumulador puede mantener memoria constante.
