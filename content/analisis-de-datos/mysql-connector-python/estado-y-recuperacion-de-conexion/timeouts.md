---
titulo: Timeouts
orden: 50
busqueda:
  - connection_timeout
  - read_timeout
  - write_timeout
plantilla: curso
---

## Explicación

connection_timeout limita la conexión inicial; read_timeout y write_timeout limitan esperas de lectura y escritura.

## Ejemplo [1] · Abrir con tiempos máximos

```python
with abrir(connection_timeout=5, read_timeout=10, write_timeout=10) as cnx:
    print(cnx.connected)
```

### Resultado

True si se conecta.

## Para recordar

Un timeout no demuestra que el servidor no ejecutó una escritura.
