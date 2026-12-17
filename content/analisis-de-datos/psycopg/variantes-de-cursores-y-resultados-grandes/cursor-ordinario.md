---
titulo: Cursor ordinario
orden: 20
busqueda:
  - Cursor ordinario
  - Leer los dos primeros resultados
  - Variantes de cursores y resultados grandes
plantilla: curso
---

## Explicación

El `Cursor` recibe el resultado del servidor y lo conserva del lado del cliente. Es adecuado para consultas pequeñas o medianas.

## Ejemplo [1] · Leer los dos primeros resultados

```python
cur.execute("SELECT id FROM pedidos ORDER BY id")
print(cur.fetchmany(2))
```

fetchmany no convierte por sí solo un Cursor en ServerCursor.

### Resultado

`[(101,), (102,)]`.

## Para recordar

fetchmany no convierte por sí solo un Cursor en ServerCursor.
