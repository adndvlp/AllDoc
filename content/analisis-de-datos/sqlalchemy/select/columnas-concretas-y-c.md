---
titulo: Columnas concretas y .c
orden: 20
busqueda:
  - Columnas concretas y .c
  - Mostrar nombre y precio
plantilla: curso
---

## Explicación

La colección .c contiene las columnas de Table. Selecciona solo las que necesitas.

## Ejemplo [1] · Mostrar nombre y precio

```python probar
ver(select(productos.c.nombre,productos.c.precio).order_by(productos.c.id))
```

select(tabla) pide todas sus columnas.

### Resultado · Ver resultado

```text
('nombre', 'precio')
[('Mouse', 100), ('Teclado', 200), ('Silla', 300)]
```

## Para recordar

select(tabla) pide todas sus columnas.
