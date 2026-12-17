---
titulo: Tipos de datos y conversiones
orden: 10
busqueda:
  - Definición
  - Consultar los tipos de las columnas
plantilla: curso
---

## Explicación

Los tipos de SQLAlchemy describen columnas y convierten valores entre Python y la base. Algunos son portables; otros son específicos de un dialecto.

## Ejemplo [1] · Consultar los tipos de las columnas

```python probar
print([(c.name, str(c.type)) for c in pedidos.c])
```

Elige el tipo por significado, no solo por cómo se muestra.

### Resultado · Ver resultado

[('id', 'INTEGER'), ('cliente_id', 'INTEGER'), ('monto', 'INTEGER'), ('fecha', 'DATE'), ('estado', 'VARCHAR(20)'), ('cupon', 'VARCHAR(20)')]

## Para recordar

Elige el tipo por significado, no solo por cómo se muestra.
