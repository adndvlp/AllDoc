---
titulo: callproc y procedimientos
orden: 30
busqueda:
  - callproc y procedimientos
  - Invocar una función integrada
  - Migración y compatibilidad especializada
plantilla: curso
---

## Explicación

Psycopg 3 no ofrece el método callproc de Psycopg 2. Se usa SQL: SELECT para funciones y CALL para procedimientos.

## Ejemplo [1] · Invocar una función integrada

```python
cur.execute("SELECT upper(%s)", ("ventas",))
print(cur.fetchone())
```

El objeto de PostgreSQL determina si corresponde SELECT o CALL.

### Resultado

`('VENTAS',)`.

## Para recordar

El objeto de PostgreSQL determina si corresponde SELECT o CALL.

## Nota

Para un procedimiento existente: `cur.execute("CALL mi_procedimiento(%s)", (valor,))`; sus permisos y transacciones dependen de la definición.
