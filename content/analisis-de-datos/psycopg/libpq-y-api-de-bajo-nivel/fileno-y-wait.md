---
titulo: fileno y wait
orden: 70
busqueda:
  - fileno y wait
  - Obtener el descriptor de una conexión abierta
  - libpq y API de bajo nivel
plantilla: curso
---

## Explicación

`fileno()` devuelve el descriptor de conexión; `wait()` consume un generador de operaciones de E/S interno o de extensión hasta finalizarlo.

## Ejemplo [1] · Obtener el descriptor de una conexión abierta

```python
print(conn.fileno() >= 0)
```

No hacer lecturas manuales del socket mientras Psycopg gestiona la conexión.

### Resultado

`True` si existe un descriptor válido.

## Para recordar

No hacer lecturas manuales del socket mientras Psycopg gestiona la conexión.

## Nota

`wait()` es para integraciones avanzadas; usar execute o AsyncConnection para el trabajo normal.
