---
titulo: fetchmany y arraysize
orden: 30
busqueda:
  - fetchmany y arraysize
  - Leer dos lotes de clientes
  - Recuperación de resultados
plantilla: curso
---

## Explicación

`fetchmany(n)` recupera hasta n filas; sin argumento usa `arraysize`.

## Ejemplo [1] · Leer dos lotes de clientes

```python
cur.execute("SELECT id FROM clientes ORDER BY id")
cur.arraysize = 2
print(cur.fetchmany())
print(cur.fetchmany())
print(cur.fetchmany())
```

Avanza el cursor y devuelve lista vacía al agotarse.

### Resultado

`[(1,), (2,)]`, `[(3,), (4,)]`, `[]`.

## Para recordar

Avanza el cursor y devuelve lista vacía al agotarse.

## Nota

En un cursor ordinario el servidor ya envió el resultado; esto no garantiza bajo consumo de memoria.
