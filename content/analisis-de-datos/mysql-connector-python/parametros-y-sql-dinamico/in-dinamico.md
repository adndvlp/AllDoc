---
titulo: IN dinámico
orden: 50
busqueda:
  - IN
  - placeholders
  - lista vacía
plantilla: curso
---

## Explicación

Genera un marcador por valor; los valores siguen separados del SQL.

## Ejemplo [1] · Buscar varios clientes

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    ids = [1, 3]
    markers = ",".join(["%s"] * len(ids))
    cur.execute(f"SELECT name FROM customers WHERE customer_id IN ({markers}) ORDER BY customer_id", tuple(ids))
    print(cur.fetchall())
```

### Resultado

[('Ana',), ('Marta',)].

## Para recordar

Trata la lista vacía antes de construir IN ().

## Nota

Solo se interpola una secuencia de marcadores generada por el programa.
