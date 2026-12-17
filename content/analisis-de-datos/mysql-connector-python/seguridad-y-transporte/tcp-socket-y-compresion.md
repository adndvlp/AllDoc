---
titulo: TCP, socket y compresión
orden: 50
busqueda:
  - unix_socket
  - compress
  - TCP/IP
plantilla: curso
---

## Explicación

El transporte puede ser TCP o socket Unix; compress=True solicita compresión del protocolo.

## Ejemplo [1] · Solicitar compresión

```python
with abrir(compress=True) as cnx:
    with cnx.cursor() as cur:
        cur.execute("SHOW SESSION STATUS LIKE 'Compression'")
        print(cur.fetchall())
```

### Resultado

Estado de compresión negociado con el servidor.

## Para recordar

Un socket requiere servidor local y ruta válida; comprimir no equivale a cifrar.
