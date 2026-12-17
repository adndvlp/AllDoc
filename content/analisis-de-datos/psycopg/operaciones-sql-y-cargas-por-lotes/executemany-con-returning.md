---
titulo: executemany con returning
orden: 80
busqueda:
  - executemany con returning
  - Recuperar los IDs insertados
  - Operaciones SQL y cargas por lotes
plantilla: curso
---

## Explicación

`returning=True` conserva un conjunto de resultados por cada ejecución.

## Ejemplo [1] · Recuperar los IDs insertados

```python
cur.executemany("INSERT INTO clientes VALUES (%s,%s,%s) RETURNING id", [(9,"Eva",None),(10,"Leo",None)], returning=True)
print(cur.fetchone())
cur.nextset()
print(cur.fetchone())
```

Usar nextset para pasar al resultado de la siguiente ejecución.

### Resultado

`(9,)`, luego `(10,)`; rollback al final.

## Para recordar

Usar nextset para pasar al resultado de la siguiente ejecución.
