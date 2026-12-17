---
titulo: PRAGMA table_info y table_list
orden: 20
busqueda:
  - table_info
  - table_list
  - table_xinfo
plantilla: curso
---

## Explicación

table_info devuelve columnas y restricciones básicas; table_list enumera tablas y vistas.

## Ejemplo [1] · Inspeccionar tablas y columnas

```python probar
print([r[1] for r in con.execute("PRAGMA table_info(clientes)")])
print(sorted(r[1] for r in con.execute("PRAGMA table_list") if r[0] == "main" and not r[1].startswith("sqlite_")))
```

Extraemos los nombres de los resultados de PRAGMA.

### Resultado

`['id', 'nombre', 'pais']`; `['clientes', 'contactos', 'pedidos']`.

## Para recordar

table_xinfo incluye columnas generadas u ocultas.

## Nota

table_list requiere SQLite 3.37+.
