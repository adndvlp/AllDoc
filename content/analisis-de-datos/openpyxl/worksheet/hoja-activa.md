---
titulo: active y sheetnames
orden: 20
busqueda:
  - hoja activa
  - listar hojas
plantilla: curso
---

## Explicación

active devuelve la hoja activa; sheetnames devuelve los títulos en orden.

## Ejemplo [1] · Activar la hoja Resumen

```python probar
wb.active = 1
print(wb.active.title, wb.sheetnames)
```

### Resultado

Resumen ['Ventas', 'Resumen'].

## Para recordar

La hoja activa puede cambiar; no presupongas que siempre es la de ventas.
