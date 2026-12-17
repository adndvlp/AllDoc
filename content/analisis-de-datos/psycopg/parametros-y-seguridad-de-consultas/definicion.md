---
titulo: Parámetros y seguridad de consultas
orden: 10
busqueda:
  - Definición
  - Consultar pedidos de un cliente
  - Parámetros y seguridad de consultas
plantilla: curso
---

## Explicación

Una consulta parametrizada mantiene separados el SQL y los valores de entrada. Psycopg adapta los objetos Python al tipo SQL correspondiente.

## Ejemplo [1] · Consultar pedidos de un cliente

```python
cur.execute("SELECT id FROM pedidos WHERE cliente_id = %s ORDER BY id", (1,))
print(cur.fetchall())
```

El marcador va en el SQL; el valor va en el segundo argumento.

### Resultado

`[(101,), (102,)]`.

## Para recordar

El marcador va en el SQL; el valor va en el segundo argumento.
