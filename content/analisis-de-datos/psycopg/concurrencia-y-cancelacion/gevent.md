---
titulo: Gevent
orden: 60
busqueda:
  - Gevent
  - Consultar con dos greenlets
  - Concurrencia y cancelación
plantilla: curso
---

## Explicación

Gevent permite concurrencia cooperativa mediante greenlets. Psycopg 3 puede cooperar con sockets parcheados desde versiones compatibles.

## Ejemplo [1] · Consultar con dos greenlets

```python
# Ejecutar en un proceso nuevo con gevent instalado.
from gevent import monkey
monkey.patch_all()
import gevent
import psycopg
def leer(n):
    with psycopg.connect(DSN) as c:
        return c.execute("SELECT %s::int", (n,)).fetchone()[0]
trabajos = [gevent.spawn(leer, n) for n in (1,2)]
gevent.joinall(trabajos, raise_error=True)
print([g.value for g in trabajos])
```

No confundir greenlets con asyncio; aplicar monkey patch antes de los imports de E/S.

### Resultado

`[1, 2]`.

## Para recordar

No confundir greenlets con asyncio; aplicar monkey patch antes de los imports de E/S.

## Nota

Definir DSN sin abrir conexiones antes del monkey patch; revisar soporte en el entorno y la versión.
