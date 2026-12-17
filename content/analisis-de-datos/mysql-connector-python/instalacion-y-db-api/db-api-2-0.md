---
titulo: DB-API 2.0
orden: 30
busqueda:
  - PEP 249
  - apilevel
  - paramstyle
  - threadsafety
plantilla: curso
---

## Explicación

Las constantes describen la interfaz y sus límites.

## Ejemplo [1] · Consultar capacidades

```python
print(mysql.connector.apilevel)
print(mysql.connector.paramstyle)
print(mysql.connector.threadsafety)
```

### Resultado

2.0, pyformat, 1 (en líneas separadas).

## Para recordar

threadsafety 1 permite compartir el módulo, no una conexión entre hilos.
