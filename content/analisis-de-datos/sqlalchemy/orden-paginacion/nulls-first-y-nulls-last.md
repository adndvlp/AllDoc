---
titulo: nulls_first() y nulls_last()
orden: 30
busqueda:
  - nulls_first() y nulls_last()
  - Mostrar países desconocidos al final
plantilla: curso
---

## Explicación

Solicitan posición explícita de NULL en el orden.

## Ejemplo [1] · Mostrar países desconocidos al final

```python probar
ver(select(clientes.c.nombre,clientes.c.pais).order_by(clientes.c.pais.asc().nulls_last(),clientes.c.id))
```

No todos los motores admiten NULLS FIRST/LAST.

### Resultado · Ver resultado

```text
('nombre', 'pais')
[('Marta', 'ES'), ('Eva', 'ES'), ('Ana', 'MX'), ('Luis', 'MX'), ('Noa', None)]
```

## Para recordar

No todos los motores admiten NULLS FIRST/LAST.

## Nota

SQLite 3.30+ y PostgreSQL lo admiten; en MySQL usa un criterio adicional como columna.is_(None).
