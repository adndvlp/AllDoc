---
titulo: fetchone() y fetchmany()
orden: 30
busqueda:
  - fetchone() y fetchmany()
  - Leer una fila y luego dos
plantilla: curso
---

## Explicación

fetchone() obtiene la siguiente fila; fetchmany(n) lee hasta n filas.

## Ejemplo [1] · Leer una fila y luego dos

```python probar
with engine.connect() as conn:
    r = conn.execute(select(clientes.c.id).order_by(clientes.c.id))
    print(r.fetchone())
    print(r.fetchmany(2))
```

Cada llamada avanza en el resultado.

### Resultado · Ver resultado

```text
(1,)
[(2,), (3,)]
```

## Para recordar

Cada llamada avanza en el resultado.
