---
titulo: Registro de tipos personalizados
orden: 80
busqueda:
  - Registro de tipos personalizados
  - Consultar metadatos y registrarlos
  - Adaptación personalizada
plantilla: curso
---

## Explicación

Los tipos personalizados pueden necesitar recuperar información del servidor y asociar sus adaptadores al contexto que los utiliza.

## Ejemplo [1] · Consultar metadatos y registrarlos

```python
from psycopg.types import TypeInfo
info = TypeInfo.fetch(conn, "text")
info.register(conn)
print(conn.adapters.types["text"].name)
```

Registrar antes de crear cursores que deban heredar esa configuración.

### Resultado

`text`.

## Para recordar

Registrar antes de crear cursores que deban heredar esa configuración.

## Nota

Para enums, compuestos, rangos, multirangos y HSTORE usar sus registradores especializados, mostrados en el grupo correspondiente.
