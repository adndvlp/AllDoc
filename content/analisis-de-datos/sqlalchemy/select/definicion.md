---
titulo: select() y expresiones
orden: 10
busqueda:
  - Definición
  - Consultar todos los productos
plantilla: curso
---

## Explicación

select() construye una sentencia SELECT sin ejecutarla. Pasa columnas o tablas y después ejecuta mediante Connection.

## Ejemplo [1] · Consultar todos los productos

```python probar
ver(select(productos).order_by(productos.c.id))
```

Construir no es ejecutar.

### Resultado · Ver resultado

```text
('id', 'nombre', 'categoria', 'precio')
[(1, 'Mouse', 'Tech', 100), (2, 'Teclado', 'Tech', 200), (3, 'Silla', 'Hogar', 300)]
```

## Para recordar

Construir no es ejecutar.
