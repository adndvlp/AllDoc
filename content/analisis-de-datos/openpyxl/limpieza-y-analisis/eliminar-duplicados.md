---
titulo: Eliminar duplicados
orden: 40
busqueda:
  - deduplicar
  - set
  - reconstruir hoja
plantilla: curso
---

## Explicación

Reconstruye una hoja con una sola fila por clave, conservando la primera o la última según una regla explícita.

## Ejemplo [1] · Conservar la primera venta por ID

```python probar
ws.append([101,'Laptop','Norte',2,800,date(2026,8,1),'Completado'])
limpia = wb.create_sheet('Limpia')
limpia.append(next(ws.values))
vistos = set()
for r in ws.iter_rows(min_row=2,values_only=True):
    if r[0] not in vistos:
        limpia.append(r)
        vistos.add(r[0])
print(limpia.max_row)
```

### Resultado

6 (cabecera y cinco registros).

## Para recordar

No elimines duplicados sin decidir qué versión conservar.
