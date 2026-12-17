---
titulo: like() e ilike()
orden: 70
busqueda:
  - like() e ilike()
  - Buscar nombres con A al inicio
plantilla: curso
---

## Explicación

like() usa patrones % y _; ilike() pide comparación sin distinción de mayúsculas según el dialecto.

## Ejemplo [1] · Buscar nombres con A al inicio

```python probar
ver(select(clientes.c.nombre).where(clientes.c.nombre.ilike("a%")).order_by(clientes.c.id))
```

La sensibilidad de LIKE depende de la base y collation.

### Resultado · Ver resultado

```text
('nombre',)
[('Ana',)]
```

## Para recordar

La sensibilidad de LIKE depende de la base y collation.
