---
titulo: Filtrar y ordenar datos reales
orden: 70
busqueda:
  - filtro real
  - sorted
  - lambda
  - ordenar
plantilla: curso
---

## Explicación

Usa condiciones y sorted() para seleccionar y ordenar registros en Python.

## Ejemplo [1] · Ordenar ventas completadas por importe

```python probar
filas = [r for r in ws.iter_rows(min_row=2,values_only=True) if r[6]=='Completado']
filas = sorted(filas,key=lambda r:r[3]*r[4],reverse=True)
print([r[0] for r in filas])
```

### Resultado

[101, 104, 102].

## Para recordar

Esto modifica la lista, no configura el autofiltro de Excel.
