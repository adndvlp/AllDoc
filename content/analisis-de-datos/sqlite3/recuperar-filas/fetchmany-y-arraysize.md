---
titulo: fetchmany() y arraysize
orden: 30
busqueda:
  - fetchmany
  - arraysize
  - bloques
plantilla: curso
---

## Explicación

`fetchmany(n)` recupera hasta n filas; si se omite n usa `cursor.arraysize`.

## Ejemplo [1] · Recuperar dos filas por bloque

```python probar
cur = con.execute("SELECT id FROM clientes ORDER BY id")
cur.arraysize = 2
print(cur.fetchmany())
print(cur.fetchmany())
print(cur.fetchmany())
```

La lista vacía indica fin de lectura.

### Resultado

`[(1,), (2,)]`, `[(3,), (4,)]`, `[]`.

## Para recordar

Lee por lotes sin cargar todo.
