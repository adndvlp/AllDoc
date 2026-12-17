---
titulo: PGcancel y PollingStatus
orden: 60
busqueda:
  - PGcancel y PollingStatus
  - Consultar constantes sin iniciar una operación
  - libpq y API de bajo nivel
plantilla: curso
---

## Explicación

PGcancel representa un mecanismo de cancelación de libpq; PollingStatus permite interpretar el avance de operaciones no bloqueantes, como una conexión en establecimiento.

## Ejemplo [1] · Consultar constantes sin iniciar una operación

```python
from psycopg import pq
print(pq.PollingStatus.OK.name)
print(pq.PollingStatus.READING.name)
```

Preferir `cancel_safe()` y las conexiones async para no manipular manualmente el protocolo.

### Resultado

`OK`, `READING`.

## Para recordar

Preferir `cancel_safe()` y las conexiones async para no manipular manualmente el protocolo.

## Nota

La cancelación de bajo nivel tiene requisitos de versión; no llamar métodos privados de la conexión.
