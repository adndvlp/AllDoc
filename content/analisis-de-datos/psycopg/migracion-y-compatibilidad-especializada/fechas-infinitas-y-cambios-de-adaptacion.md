---
titulo: Fechas infinitas y cambios de adaptación
orden: 40
busqueda:
  - Fechas infinitas y cambios de adaptación
  - Leer una fecha infinita como texto
  - Migración y compatibilidad especializada
plantilla: curso
---

## Explicación

PostgreSQL admite fechas fuera del rango de datetime y valores infinity. La conversión predeterminada de Psycopg 3 no los representa automáticamente como fechas Python finitas.

## Ejemplo [1] · Leer una fecha infinita como texto

```python
cur.execute("SELECT 'infinity'::date::text")
print(cur.fetchone())
```

Definir explícitamente una política para fechas especiales.

### Resultado

`('infinity',)`.

## Para recordar

Definir explícitamente una política para fechas especiales.

## Nota

Leer directamente como date puede producir DataError; un loader personalizado puede implementar una política distinta.
