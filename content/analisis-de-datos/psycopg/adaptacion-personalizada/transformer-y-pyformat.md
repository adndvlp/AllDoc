---
titulo: Transformer y PyFormat
orden: 70
busqueda:
  - Transformer y PyFormat
  - Obtener un dumper para texto
  - Adaptación personalizada
plantilla: curso
---

## Explicación

Transformer coordina la adaptación de los valores de una consulta; PyFormat distingue selección automática, texto y binario.

## Ejemplo [1] · Obtener un dumper para texto

```python
from psycopg.adapt import Transformer, PyFormat
tx = Transformer(conn)
dumper = tx.get_dumper(42, PyFormat.TEXT)
print(bytes(dumper.dump(42)))
```

Es una API de extensión; la mayoría de consultas no necesita usarla directamente.

### Resultado

`b'42'`.

## Para recordar

Es una API de extensión; la mayoría de consultas no necesita usarla directamente.
