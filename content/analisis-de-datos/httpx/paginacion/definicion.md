---
titulo: Paginación
orden: 10
busqueda:
  - pagination
  - page
  - cursor
  - offset
  - next
plantilla: curso
---

## Explicación

Una API paginada devuelve una parte de los registros en cada respuesta. Debes solicitar las páginas restantes según el contrato del servicio.

## Ejemplo [1] · Inspeccionar primera página

```python probar
with demo() as c:
    datos = c.get("/pedidos").json()
    print(len(datos["items"]), datos["total"], datos["next_cursor"])
```

Una primera página exitosa no significa que la extracción esté completa.

### Resultado

`2 4 2`.

## Para recordar

Una primera página exitosa no significa que la extracción esté completa.
