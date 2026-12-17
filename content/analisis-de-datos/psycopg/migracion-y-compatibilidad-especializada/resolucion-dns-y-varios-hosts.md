---
titulo: Resolución DNS y varios hosts
orden: 60
busqueda:
  - Resolución DNS y varios hosts
  - Construir una configuración con hosts alternativos
  - Migración y compatibilidad especializada
plantilla: curso
---

## Explicación

libpq admite varias direcciones y hosts en conninfo. Psycopg también ofrece utilidades de resolución DNS para integraciones especializadas.

## Ejemplo [1] · Construir una configuración con hosts alternativos

```python
from psycopg.conninfo import make_conninfo, conninfo_to_dict
d = make_conninfo("", host="db1.example,db2.example", port="5432,5432")
print(conninfo_to_dict(d)["host"])
```

El módulo `_dns` tiene nombre interno; no depender de él en código de aplicación salvo API documentada y versión fijada.

### Resultado

`db1.example,db2.example`; no realiza DNS ni conexión.

## Para recordar

El módulo `_dns` tiene nombre interno; no depender de él en código de aplicación salvo API documentada y versión fijada.

## Nota

Para producción utilizar hosts reales y, si procede, target_session_attrs. Las funciones de resolución SRV requieren revisar la API y dependencias opcionales documentadas.
