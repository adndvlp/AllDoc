---
titulo: Iteración
orden: 50
busqueda:
  - for row in cursor
  - iteración
plantilla: curso
---

## Explicación

El cursor puede recorrerse con for para procesar cada fila.

## Ejemplo [1] · Procesar clientes uno a uno

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT name FROM customers ORDER BY customer_id")
    for (name,) in cur:
        print(name)
```

### Resultado

Ana, Luis, Marta y Diego.

## Para recordar

En un cursor sin búfer evita acumular filas en una lista si no hace falta.
