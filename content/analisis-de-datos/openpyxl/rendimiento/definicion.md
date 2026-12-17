---
titulo: Archivos grandes y memoria
orden: 10
busqueda:
  - read_only
  - write_only
  - rendimiento
  - memoria
plantilla: curso
---

## Explicación

Los modos optimizados permiten leer o generar libros grandes de forma incremental.

## Ejemplo [1] · Leer la cabecera sin cargar todo el libro

```python probar
libro = load_workbook('ventas_base.xlsx',read_only=True)
print(next(libro['Ventas'].values))
libro.close()
```

### Resultado

('ID', 'Producto', 'Region', 'Unidades', 'Precio', 'Fecha', 'Estado').

## Para recordar

No ofrecen todas las operaciones del modo normal.
