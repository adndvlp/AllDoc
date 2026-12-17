---
titulo: charset, collation y Unicode
orden: 50
busqueda:
  - utf8mb4
  - collation
  - use_unicode
plantilla: curso
---

## Explicación

charset controla la codificación; collation las comparaciones y el orden del texto.

## Ejemplo [1] · Comprobar una conexión Unicode

```python
with abrir(charset="utf8mb4", collation="utf8mb4_0900_ai_ci", use_unicode=True) as cnx, cnx.cursor() as cur:
    cur.execute("SELECT %s", ("México",))
    print(cur.fetchall())
```

### Resultado

[('México',)].

## Para recordar

No confundas codificación de caracteres con reglas de comparación.
