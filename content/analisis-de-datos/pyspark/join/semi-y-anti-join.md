---
titulo: Semi y anti join
orden: 40
busqueda:
  - Semi y anti join
  - buscar clientes que nunca pidieron
  - join
plantilla: curso
---

## Explicación

`left_semi` devuelve solo filas izquierdas con coincidencia; `left_anti` las que no coinciden. Ninguno añade columnas derechas.

## Ejemplo [1] · Buscar clientes que nunca pidieron

```python
customers.join(orders,"customer_id","left_anti").select("name").orderBy("name").show()
```

### Resultado

Diego, Sofia.

## Para recordar

Un semi join evita multiplicar filas izquierdas por coincidencias derechas.
