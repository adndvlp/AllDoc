---
titulo: Cursores
orden: 10
busqueda:
  - cursor
  - objeto cursor
plantilla: curso
---

## Explicación

cursor() crea un objeto para enviar SQL y leer el resultado de una sesión.

## Ejemplo [1] · Consultar un cliente

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT name FROM customers WHERE customer_id = 1")
    print(cur.fetchone())
```

### Resultado

('Ana',).

## Para recordar

El cursor no es una conexión independiente.
