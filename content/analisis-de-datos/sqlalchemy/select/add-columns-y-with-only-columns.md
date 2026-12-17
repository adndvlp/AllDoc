---
titulo: add_columns() y with_only_columns()
orden: 70
busqueda:
  - add_columns() y with_only_columns()
  - Ampliar y reducir una consulta
plantilla: curso
---

## Explicación

add_columns() añade expresiones; with_only_columns() sustituye la selección. Devuelven otra sentencia.

## Ejemplo [1] · Ampliar y reducir una consulta

```python probar
s=select(productos.c.nombre)
ver(s.add_columns(productos.c.precio).order_by(productos.c.id))
ver(s.with_only_columns(productos.c.id).order_by(productos.c.id))
```

Guarda el resultado de cada transformación.

### Resultado · Ver resultado

```text
('nombre', 'precio')
[('Mouse', 100), ('Teclado', 200), ('Silla', 300)]
('id',)
[(1,), (2,), (3,)]
```

## Para recordar

Guarda el resultado de cada transformación.
