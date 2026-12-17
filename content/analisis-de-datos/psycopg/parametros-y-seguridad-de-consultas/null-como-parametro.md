---
titulo: NULL como parámetro
orden: 90
busqueda:
  - NULL como parámetro
  - Encontrar un país ausente
  - Parámetros y seguridad de consultas
plantilla: curso
---

## Explicación

`None` se adapta a NULL. Para igualdad que trate NULL como un valor comparable se usa `IS NOT DISTINCT FROM`.

## Ejemplo [1] · Encontrar un país ausente

```python
cur.execute("SELECT nombre FROM clientes WHERE pais IS NOT DISTINCT FROM %s", (None,))
print(cur.fetchall())
```

`= NULL` no devuelve verdadero; `IS %s` no es una forma válida de parametrizar `IS NULL`.

### Resultado

`[('Diego',)]`.

## Para recordar

`= NULL` no devuelve verdadero; `IS %s` no es una forma válida de parametrizar `IS NULL`.
