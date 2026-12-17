---
titulo: PRAGMA integrity_check y foreign_key_check
orden: 50
busqueda:
  - integrity_check
  - foreign_key_check
plantilla: curso
---

## Explicación

integrity_check revisa consistencia interna; foreign_key_check busca violaciones referenciales.

## Ejemplo [1] · Validar la demo

```python probar
print(con.execute("PRAGMA integrity_check").fetchall())
print(con.execute("PRAGMA foreign_key_check").fetchall())
```

La lista vacía indica que no hay violaciones detectadas.

### Resultado

`[('ok',)]`, `[]`.

## Para recordar

Una prueba no sustituye a la otra.
