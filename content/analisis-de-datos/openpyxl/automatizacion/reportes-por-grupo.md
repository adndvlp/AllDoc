---
titulo: Reportes por región
orden: 40
busqueda:
  - reportes individuales
  - sucursal
  - automatizar archivos
plantilla: curso
---

## Explicación

Separa registros por una categoría para generar entregables por sucursal o cliente.

## Ejemplo [1] · Generar un archivo por región

```python probar
from collections import defaultdict
grupos = defaultdict(list)
for r in ws.iter_rows(min_row=2,values_only=True):
    grupos[r[2] or 'Sin_region'].append(r)
for region,filas in grupos.items():
    b = Workbook()
    b.active.append(next(ws.values))
    for r in filas:
        b.active.append(r)
    b.save(f'ventas_{region}.xlsx')
print(sorted(grupos))
```

### Resultado

['Norte', 'Sin_region', 'Sur']; tres archivos con 2, 1 y 2 ventas respectivamente.

## Para recordar

Usa una lista de nombres de archivo controlados; no utilices texto externo sin validar rutas.
