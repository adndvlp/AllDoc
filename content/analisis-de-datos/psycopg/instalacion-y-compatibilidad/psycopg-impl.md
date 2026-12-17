---
titulo: PSYCOPG_IMPL
orden: 40
busqueda:
  - PSYCOPG_IMPL
  - Inspeccionar la implementación
  - Instalación y compatibilidad
plantilla: curso
---

## Explicación

La variable `PSYCOPG_IMPL` permite exigir una implementación concreta antes de importar.

## Ejemplo [1] · Inspeccionar la implementación

```python
from psycopg import pq
print(pq.__impl__)
print(pq.version())
```

`psycopg.pq.__impl__` identifica la implementación efectiva.

### Resultado

`binary`, `c` o `python`, y la versión numérica de libpq.

## Para recordar

`psycopg.pq.__impl__` identifica la implementación efectiva.

## Nota

Configurar `PSYCOPG_IMPL=binary`, `c` o `python` antes de arrancar Python si se necesita forzar una; falla si no está disponible.
