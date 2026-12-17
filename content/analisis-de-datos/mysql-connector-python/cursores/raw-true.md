---
titulo: raw=True
orden: 60
busqueda:
  - raw cursor
  - bytes
plantilla: curso
---

## Explicación

Evita la conversión normal de valores del servidor a tipos Python.

## Ejemplo [1] · Obtener el valor sin convertir

```python
with abrir(use_pure=True) as cnx, cnx.cursor(raw=True) as cur:
    cur.execute("SELECT 800")
    print(cur.fetchone())
```

### Resultado

(b'800',).

## Para recordar

Úsalo cuando quieras controlar la conversión.
