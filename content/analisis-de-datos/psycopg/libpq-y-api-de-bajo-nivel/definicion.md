---
titulo: libpq y API de bajo nivel
orden: 10
busqueda:
  - Definición
  - Inspeccionar la versión de libpq
  - libpq y API de bajo nivel
plantilla: curso
---

## Explicación

`psycopg.pq` expone una interfaz cercana a libpq, la biblioteca cliente de PostgreSQL. Permite inspeccionar detalles del protocolo sin depender únicamente de la capa DB-API.

## Ejemplo [1] · Inspeccionar la versión de libpq

```python
from psycopg import pq
print(pq.version())
```

Usar la API de alto nivel salvo que necesites control especializado.

### Resultado

Un entero que codifica la versión de libpq instalada o incluida por el controlador.

## Para recordar

Usar la API de alto nivel salvo que necesites control especializado.
