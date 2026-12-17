---
titulo: INSERT, UPDATE y DELETE
orden: 10
busqueda:
  - Definición
  - Insertar un producto
plantilla: curso
---

## Explicación

insert(), update() y delete() construyen cambios sobre tablas. Ejecuta en una transacción para decidir cuándo se guardan.

## Ejemplo [1] · Insertar un producto

```python probar
with engine.begin() as conn:
    conn.execute(insert(productos).values(id=4,nombre="Mesa",categoria="Hogar",precio=400))
ver(select(productos).where(productos.c.id==4))
```

Comprueba WHERE antes de modificar o eliminar filas.

### Resultado · Ver resultado

```text
('id', 'nombre', 'categoria', 'precio')
[(4, 'Mesa', 'Hogar', 400)]
```

## Para recordar

Comprueba WHERE antes de modificar o eliminar filas.
