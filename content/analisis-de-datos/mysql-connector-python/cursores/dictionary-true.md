---
titulo: dictionary=True
orden: 30
busqueda:
  - dictionary cursor
  - dict
plantilla: curso
---

## Explicación

Devuelve diccionarios cuyas claves son los nombres o alias de columnas.

## Ejemplo [1] · Leer por nombre de columna

```python
with abrir() as cnx, cnx.cursor(dictionary=True) as cur:
    cur.execute("SELECT name FROM customers WHERE customer_id=1")
    print(cur.fetchone()["name"])
```

### Resultado

Ana.

## Para recordar

Usa alias únicos cuando haya columnas homónimas.
