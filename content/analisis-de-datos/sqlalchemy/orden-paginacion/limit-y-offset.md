---
titulo: limit() y offset()
orden: 40
busqueda:
  - limit() y offset()
  - Leer la segunda página de dos clientes
plantilla: curso
---

## Explicación

limit() define máximo de filas; offset() salta filas.

## Ejemplo [1] · Leer la segunda página de dos clientes

```python probar
ver(select(clientes.c.nombre).order_by(clientes.c.id).limit(2).offset(2))
```

En datos que cambian, paginación por clave puede ser más estable.

### Resultado · Ver resultado

```text
('nombre',)
[('Marta',), ('Noa',)]
```

## Para recordar

En datos que cambian, paginación por clave puede ser más estable.
