---
titulo: Dumper y register_dumper
orden: 30
busqueda:
  - Dumper y register_dumper
  - Adaptar una etiqueta propia a texto
  - Adaptación personalizada
plantilla: curso
---

## Explicación

Un Dumper define cómo enviar un objeto Python en un formato PostgreSQL. Se registra para una clase Python y, si hace falta, un OID.

## Ejemplo [1] · Adaptar una etiqueta propia a texto

```python
from psycopg.adapt import Dumper
class Etiqueta:
    def __init__(self, valor):
        self.valor = valor
class EtiquetaDumper(Dumper):
    def dump(self, obj):
        return obj.valor.encode("utf-8")
cur.adapters.register_dumper(Etiqueta, EtiquetaDumper)
cur.execute("SELECT %s::text", (Etiqueta("VIP"),))
print(cur.fetchone())
```

La salida de dump son bytes o un valor admitido por la API de adaptación.

### Resultado

`('VIP',)`.

## Para recordar

La salida de dump son bytes o un valor admitido por la API de adaptación.

## Nota

El ejemplo usa UTF-8 y un cast explícito; para adaptación general considerar el encoding del contexto.
