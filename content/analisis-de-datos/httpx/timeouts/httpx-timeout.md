---
titulo: httpx.Timeout
orden: 30
busqueda:
  - connect
  - read
  - write
  - pool
plantilla: curso
---

## Explicación

Permite distinguir espera de conexión, lectura, escritura y adquisición de una conexión del pool.

## Ejemplo [1] · Configurar los cuatro límites

```python probar
t = httpx.Timeout(connect=3, read=20, write=10, pool=2)
print(t.connect, t.read, t.write, t.pool)
```

Cada límite controla una fase distinta.

### Resultado

`3 20 10 2`.

## Para recordar

Cada límite controla una fase distinta.
