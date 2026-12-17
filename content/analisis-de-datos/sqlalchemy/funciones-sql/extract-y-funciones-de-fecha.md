---
titulo: extract() y funciones de fecha
orden: 50
busqueda:
  - extract() y funciones de fecha
  - Extraer año y mes
plantilla: curso
---

## Explicación

extract() extrae partes de fechas de forma adaptada por el dialecto; func.current_date() solicita la fecha de la base.

## Ejemplo [1] · Extraer año y mes

```python probar
ver(select(pedidos.c.id,sa.extract("year",pedidos.c.fecha).label("anio"),sa.extract("month",pedidos.c.fecha).label("mes")).where(pedidos.c.id==101))
```

YEAR y DATE_FORMAT son propios de algunos motores.

### Resultado · Ver resultado

```text
('id', 'anio', 'mes')
[(101, 2026, 2)]
```

## Para recordar

YEAR y DATE_FORMAT son propios de algunos motores.
