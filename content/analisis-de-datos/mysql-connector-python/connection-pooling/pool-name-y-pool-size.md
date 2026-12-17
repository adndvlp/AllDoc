---
titulo: pool_name y pool_size
orden: 20
busqueda:
  - pool_name
  - pool_size
  - get_connection
plantilla: curso
---

## Explicación

connect puede crear o reutilizar un pool nombrado; su capacidad se fija al crearlo.

## Ejemplo [1] · Crear un pool implícito

```python
with abrir(pool_name="lab_implicit", pool_size=2) as cnx:
    print(cnx.pool_name)
```

### Resultado

lab_implicit.

## Para recordar

Elige tamaño según concurrencia y límites del servidor.
