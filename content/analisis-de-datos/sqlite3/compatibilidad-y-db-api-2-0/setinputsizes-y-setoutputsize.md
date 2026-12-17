---
titulo: setinputsizes() y setoutputsize()
orden: 40
busqueda:
  - setinputsizes
  - setoutputsize
  - DB-API
plantilla: curso
---

## Explicación

Métodos requeridos por DB-API que no realizan ninguna operación en sqlite3.

## Ejemplo [1] · Usar los métodos de compatibilidad

```python probar
cur = con.cursor()
print(cur.setinputsizes([10]), cur.setoutputsize(100))
```

No se necesitan para trabajar normalmente con SQLite.

### Resultado

`None None`.

## Para recordar

No modifican tamaños ni reservan memoria en este módulo.
