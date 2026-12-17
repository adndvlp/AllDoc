---
titulo: CALL y conjuntos de resultados
orden: 30
busqueda:
  - call
  - nextset
  - stored_results
plantilla: curso
---

## Explicación

CALL puede devolver conjuntos de filas y un resultado final sin filas.

## Ejemplo [1] · Ejecutar CALL y recuperar OUT

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("CALL lab_double(7,@salida)")
    while cur.nextset():
        if cur.with_rows:
            cur.fetchall()
    cur.execute("SELECT @salida")
    print(cur.fetchall())
```

### Resultado

[(14,)].

## Para recordar

stored_results está deprecado desde 9.3; para nuevos scripts con CALL recorre nextset/fetchsets.

## Nota

Requiere lab_double; para procedimientos que devuelvan filas consume también el primer conjunto.
