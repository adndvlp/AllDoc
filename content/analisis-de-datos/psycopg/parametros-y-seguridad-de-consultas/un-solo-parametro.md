---
titulo: Un solo parámetro
orden: 30
busqueda:
  - Un solo parámetro
  - Consultar un nombre
  - Parámetros y seguridad de consultas
plantilla: curso
---

## Explicación

Una tupla de un elemento lleva una coma final; una lista de un elemento también funciona.

## Ejemplo [1] · Consultar un nombre

```python
cur.execute("SELECT nombre FROM clientes WHERE id=%s", (1,))
print(cur.fetchone())
```

`(1,)` es una tupla; `(1)` es un entero.

### Resultado

`('Ana',)`.

## Para recordar

`(1,)` es una tupla; `(1)` es un entero.
