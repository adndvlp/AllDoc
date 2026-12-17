---
titulo: rollup(), cube() y grouping_sets()
orden: 90
busqueda:
  - rollup(), cube() y grouping_sets()
  - Compilar subtotales para PostgreSQL
plantilla: curso
---

## Explicación

Generan subtotales y distintos niveles de agrupación en motores compatibles.

## Ejemplo [1] · Compilar subtotales para PostgreSQL

```python probar
from sqlalchemy.dialects import postgresql
s=select(clientes.c.pais,func.count()).group_by(func.rollup(clientes.c.pais))
print(s.compile(dialect=postgresql.dialect()))
```

SQLite no admite estas expresiones de agrupación.

### Resultado · Ver resultado

```text
SELECT clientes.pais, count(*) AS count_1 
FROM clientes GROUP BY ROLLUP(clientes.pais)
```

## Para recordar

SQLite no admite estas expresiones de agrupación.

## Nota

Solo se compila; no se ejecuta contra PostgreSQL.
