---
titulo: Varios cursores
orden: 60
busqueda:
  - Varios cursores
  - Leer dos resultados independientes
  - Cursores y ejecución
plantilla: curso
---

## Explicación

Dos cursores de una conexión conservan resultados independientes, pero comparten la sesión y la transacción.

## Ejemplo [1] · Leer dos resultados independientes

```python
with conn.cursor() as a, conn.cursor() as b:
    a.execute("SELECT 1")
    b.execute("SELECT 2")
    print(a.fetchone(), b.fetchone())
```

Para transacciones realmente independientes, abre conexiones distintas.

### Resultado

`(1,) (2,)`.

## Para recordar

Para transacciones realmente independientes, abre conexiones distintas.
