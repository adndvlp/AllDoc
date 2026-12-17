---
titulo: with_rows y statement
orden: 50
busqueda:
  - with_rows
  - statement
plantilla: curso
---

## Explicación

with_rows indica si la operación puede devolver filas; statement muestra la instrucción ejecutada.

## Ejemplo [1] · Reconocer una consulta con filas

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT 1")
    print(cur.with_rows, cur.statement)
```

### Resultado

True SELECT 1.

## Para recordar

No registres statement con datos sensibles.
